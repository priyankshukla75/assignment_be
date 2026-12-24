var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable } from '@nestjs/common';
import { lookup } from 'node:dns/promises';
import { get as getHttp } from 'node:http';
import { get as getHttps } from 'node:https';
import ipaddr from 'ipaddr.js';
const MAX_RESPONSE_BYTES = 2 * 1024 * 1024;
const DNS_TIMEOUT_MS = 5_000;
const REQUEST_TIMEOUT_MS = 15_000;
const MAX_REDIRECTS = 5;
export function isPublicIpAddress(address) {
    try {
        return ipaddr.parse(address).range() === 'unicast';
    }
    catch {
        return false;
    }
}
let SafeWebsiteFetcher = class SafeWebsiteFetcher {
    async validatePublicTarget(input) {
        const url = this.parseHttpUrl(input);
        const address = await this.resolvePublicAddress(url.hostname);
        return { url, address: address.address, family: address.family };
    }
    async fetchHomepage(input) {
        const startUrl = this.parseHttpUrl(input);
        const startedAt = performance.now();
        let currentUrl = startUrl;
        for (let redirects = 0; redirects <= MAX_REDIRECTS; redirects += 1) {
            if (currentUrl.hostname !== startUrl.hostname ||
                (startUrl.protocol === 'https:' && currentUrl.protocol !== 'https:')) {
                throw new BadRequestException('Website redirects must remain on the same host');
            }
            const address = await this.resolvePublicAddress(currentUrl.hostname);
            const response = await this.request(currentUrl, address.address, address.family);
            const statusCode = response.statusCode ?? 0;
            if ([301, 302, 303, 307, 308].includes(statusCode)) {
                const location = response.headers.location;
                if (!location) {
                    return this.asWebsiteResponse(currentUrl, response, startedAt);
                }
                if (redirects === MAX_REDIRECTS) {
                    throw new BadRequestException('Website exceeded the redirect limit');
                }
                currentUrl = this.parseHttpUrl(new URL(location, currentUrl).toString());
                continue;
            }
            return this.asWebsiteResponse(currentUrl, response, startedAt);
        }
        throw new BadRequestException('Website exceeded the redirect limit');
    }
    parseHttpUrl(value) {
        let url;
        try {
            url = new URL(value);
        }
        catch {
            throw new BadRequestException('Website URL is invalid');
        }
        if (!['http:', 'https:'].includes(url.protocol) ||
            url.username.length > 0 ||
            url.password.length > 0 ||
            (url.port && url.port !== (url.protocol === 'https:' ? '443' : '80'))) {
            throw new BadRequestException('Only public HTTP or HTTPS website URLs are supported');
        }
        url.hash = '';
        return url;
    }
    async resolvePublicAddress(hostname) {
        const host = hostname.replace(/^\[|\]$/g, '');
        let addresses;
        let timer;
        try {
            addresses = await Promise.race([
                lookup(host, { all: true, verbatim: true }),
                new Promise((_resolve, reject) => {
                    timer = setTimeout(() => reject(new Error('DNS lookup timed out')), DNS_TIMEOUT_MS);
                }),
            ]);
        }
        catch {
            throw new BadRequestException('Website hostname could not be resolved');
        }
        finally {
            if (timer)
                clearTimeout(timer);
        }
        if (addresses.length === 0 ||
            addresses.some(({ address }) => !isPublicIpAddress(address))) {
            throw new BadRequestException('Website must resolve only to public IP addresses');
        }
        return addresses[0];
    }
    request(url, address, family) {
        const transport = url.protocol === 'https:' ? getHttps : getHttp;
        const pinnedLookup = (_hostname, options, callback) => {
            if (options.all) {
                callback(null, [{ address, family }]);
            }
            else {
                callback(null, address, family);
            }
        };
        return new Promise((resolve, reject) => {
            const request = transport({
                hostname: url.hostname.replace(/^\[|\]$/g, ''),
                port: url.port || undefined,
                path: `${url.pathname}${url.search}`,
                method: 'GET',
                agent: false,
                lookup: pinnedLookup,
                headers: {
                    'User-Agent': 'SiteAuditPro/0.1 (+https://siteauditpro.local)',
                    Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.1',
                    'Accept-Encoding': 'identity',
                },
            }, (response) => {
                const chunks = [];
                let bytes = 0;
                response.on('data', (chunk) => {
                    const buffer = Buffer.isBuffer(chunk)
                        ? chunk
                        : Buffer.from(chunk);
                    bytes += buffer.length;
                    if (bytes > MAX_RESPONSE_BYTES) {
                        request.destroy(new Error('Website response exceeded the size limit'));
                        return;
                    }
                    chunks.push(buffer);
                });
                response.on('end', () => {
                    resolve(Object.assign(response, {
                        body: Buffer.concat(chunks).toString('utf8'),
                    }));
                });
                response.on('error', reject);
            });
            const deadline = setTimeout(() => request.destroy(new Error('Website request exceeded the time limit')), REQUEST_TIMEOUT_MS);
            request.once('close', () => clearTimeout(deadline));
            request.setTimeout(REQUEST_TIMEOUT_MS, () => request.destroy(new Error('Website request timed out')));
            request.on('error', reject);
            request.end();
        });
    }
    asWebsiteResponse(url, response, startedAt) {
        return {
            finalUrl: url.toString(),
            statusCode: response.statusCode ?? 0,
            headers: response.headers,
            body: response.body,
            responseTimeMs: Math.round(performance.now() - startedAt),
            htmlBytes: Buffer.byteLength(response.body, 'utf8'),
        };
    }
};
SafeWebsiteFetcher = __decorate([
    Injectable()
], SafeWebsiteFetcher);
export { SafeWebsiteFetcher };
//# sourceMappingURL=safe-website-fetcher.js.map