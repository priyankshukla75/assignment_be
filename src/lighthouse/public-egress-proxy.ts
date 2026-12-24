import { lookup } from 'node:dns/promises';
import {
  createServer,
  request as httpRequest,
  type IncomingMessage,
  type OutgoingHttpHeaders,
  type Server,
  type ServerResponse,
} from 'node:http';
import {
  connect,
  isIP,
  Socket,
  type LookupFunction,
} from 'node:net';
import { isPublicIpAddress } from '../audits/safe-website-fetcher.js';
import type { ValidatedPublicTarget } from '../audits/safe-website-fetcher.js';

const MAX_SOCKETS = 64;
const SOCKET_TIMEOUT_MS = 30_000;

export class PublicEgressProxy {
  private readonly sockets = new Set<Socket>();
  private readonly allowedHosts: Set<string>;
  private server: Server | undefined;

  constructor(
    allowedHosts: string[],
    private readonly pinnedTarget: ValidatedPublicTarget,
  ) {
    this.allowedHosts = new Set(allowedHosts);
  }

  async start(): Promise<number> {
    if (this.server) throw new Error('Egress proxy already started');
    this.server = createServer((request, response) => {
      void this.forwardHttp(request, response);
    });
    this.server.on('connect', (request, socket, head) => {
      if (!(socket instanceof Socket)) {
        socket.destroy();
        return;
      }
      void this.forwardTunnel(request, socket, head);
    });
    this.server.on('connection', (socket) => {
      if (this.sockets.size >= MAX_SOCKETS) {
        socket.destroy();
        return;
      }
      this.track(socket);
    });
    await new Promise<void>((resolve, reject) => {
      this.server?.once('error', reject);
      this.server?.listen(0, '127.0.0.1', () => resolve());
    });
    const address = this.server.address();
    if (!address || typeof address === 'string') {
      throw new Error('Egress proxy did not bind to a TCP port');
    }
    return address.port;
  }

  async stop(): Promise<void> {
    if (!this.server) return;
    for (const socket of this.sockets) socket.destroy();
    await new Promise<void>((resolve, reject) => {
      this.server?.close((error) => (error ? reject(error) : resolve()));
    });
    this.server = undefined;
  }

  private async forwardHttp(
    request: IncomingMessage,
    response: ServerResponse,
  ): Promise<void> {
    try {
      if (!['GET', 'HEAD'].includes(request.method ?? '')) {
        this.rejectHttp(response);
        return;
      }
      const targetUrl = new URL(request.url ?? '');
      if (
        targetUrl.protocol !== 'http:' ||
        targetUrl.username ||
        targetUrl.password ||
        (targetUrl.port && targetUrl.port !== '80') ||
        !this.isAllowedHost(targetUrl.hostname)
      ) {
        this.rejectHttp(response);
        return;
      }
      const address = await this.resolvePublicAddress(targetUrl.hostname);
      const lookupPinned: LookupFunction = (_hostname, options, callback) => {
        if (options.all) {
          callback(null, [{ address, family: isIP(address) }]);
        } else {
          callback(null, address, isIP(address));
        }
      };
      const headers: OutgoingHttpHeaders = {
        ...request.headers,
        host: targetUrl.host,
      };
      delete headers['proxy-authorization'];
      delete headers['proxy-connection'];
      const outgoing = httpRequest(
        {
          hostname: targetUrl.hostname,
          port: 80,
          method: request.method,
          path: `${targetUrl.pathname}${targetUrl.search}`,
          headers,
          lookup: lookupPinned,
        },
        (upstreamResponse) => {
          response.writeHead(
            upstreamResponse.statusCode ?? 502,
            upstreamResponse.headers,
          );
          upstreamResponse.pipe(response);
        },
      );
      outgoing.once('socket', (socket) => this.track(socket));
      response.once('close', () => outgoing.destroy());
      outgoing.setTimeout(SOCKET_TIMEOUT_MS, () =>
        outgoing.destroy(new Error('Proxy upstream timed out')),
      );
      outgoing.once('error', () => this.rejectHttp(response));
      request.pipe(outgoing);
    } catch {
      this.rejectHttp(response);
    }
  }

  private async forwardTunnel(
    request: IncomingMessage,
    client: Socket,
    head: Buffer,
  ): Promise<void> {
    try {
      const targetUrl = new URL(`https://${request.url ?? ''}`);
      if (
        targetUrl.username ||
        targetUrl.password ||
        (targetUrl.port && targetUrl.port !== '443') ||
        targetUrl.pathname !== '/' ||
        targetUrl.search ||
        targetUrl.hash ||
        !this.isAllowedHost(targetUrl.hostname)
      ) {
        this.rejectSocket(client);
        return;
      }
      const address = await this.resolvePublicAddress(targetUrl.hostname);
      const upstream = connect({ host: address, port: 443 });
      this.track(upstream);
      upstream.setTimeout(SOCKET_TIMEOUT_MS, () =>
        upstream.destroy(new Error('Proxy tunnel timed out')),
      );
      upstream.once('connect', () => {
        client.write(
          'HTTP/1.1 200 Connection Established\r\nProxy-Agent: SiteAudit\r\n\r\n',
        );
        if (head.length > 0) upstream.write(head);
        client.pipe(upstream);
        upstream.pipe(client);
      });
      upstream.once('error', () => client.destroy());
      client.once('error', () => upstream.destroy());
      client.once('close', () => upstream.destroy());
    } catch {
      this.rejectSocket(client);
    }
  }

  private isAllowedHost(hostname: string): boolean {
    const host = hostname.replace(/^\[|\]$/g, '').toLowerCase();
    return this.allowedHosts.has(host) && isIP(host) === 0;
  }

  private async resolvePublicAddress(hostname: string): Promise<string> {
    const host = hostname.replace(/^\[|\]$/g, '').toLowerCase();
    if (!this.isAllowedHost(host)) {
      throw new Error('Destination host is not allowlisted');
    }
    if (host === this.pinnedTarget.url.hostname.toLowerCase()) {
      if (!isPublicIpAddress(this.pinnedTarget.address)) {
        throw new Error('Pinned target address is not public');
      }
      return this.pinnedTarget.address;
    }

    const addresses = await lookup(host, { all: true, verbatim: true });
    if (
      addresses.length === 0 ||
      addresses.some(({ address }) => !isPublicIpAddress(address))
    ) {
      throw new Error('Destination did not resolve only to public addresses');
    }
    return addresses[0].address;
  }

  private track(socket: Socket): void {
    this.sockets.add(socket);
    socket.setTimeout(SOCKET_TIMEOUT_MS, () =>
      socket.destroy(new Error('Proxy connection timed out')),
    );
    socket.once('close', () => this.sockets.delete(socket));
  }

  private rejectHttp(response: ServerResponse): void {
    if (response.headersSent || response.destroyed) return;
    response.writeHead(403, { 'Connection': 'close' });
    response.end();
  }

  private rejectSocket(socket: Socket): void {
    if (socket.destroyed) return;
    socket.end(
      'HTTP/1.1 403 Forbidden\r\nConnection: close\r\nContent-Length: 0\r\n\r\n',
    );
  }
}
