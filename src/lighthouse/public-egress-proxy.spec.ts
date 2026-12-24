import { request } from 'node:http';
import { PublicEgressProxy } from './public-egress-proxy.js';

describe('public egress proxy', () => {
  it('blocks loopback destinations even when the hostname is allowlisted', async () => {
    const proxy = new PublicEgressProxy(['localhost'], {
      url: new URL('https://example.com'),
      address: '1.1.1.1',
      family: 4,
    });
    const port = await proxy.start();

    try {
      const status = await new Promise<number>((resolve, reject) => {
        const requestToProxy = request({
          host: '127.0.0.1',
          port,
          method: 'GET',
          path: 'http://localhost:5432/',
        });
        requestToProxy.once('response', (response) => {
          response.resume();
          response.once('end', () => resolve(response.statusCode ?? 0));
        });
        requestToProxy.once('error', reject);
        requestToProxy.end();
      });

      expect(status).toBe(403);
    } finally {
      await proxy.stop();
    }
  });
});
