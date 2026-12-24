import {
  SafeWebsiteFetcher,
  isPublicIpAddress,
} from './safe-website-fetcher.js';

describe('safe website fetching', () => {
  it.each(['127.0.0.1', '10.0.0.1', '169.254.169.254', '::1', 'fd00::1'])(
    'rejects non-public address %s',
    (address) => {
      expect(isPublicIpAddress(address)).toBe(false);
    },
  );

  it('accepts a public unicast address', () => {
    expect(isPublicIpAddress('1.1.1.1')).toBe(true);
  });

  it('rejects loopback and non-HTTP URL schemes before requesting a page', async () => {
    const fetcher = new SafeWebsiteFetcher();
    await expect(fetcher.fetchHomepage('http://127.0.0.1')).rejects.toThrow(
      'Website must resolve only to public IP addresses',
    );
    await expect(fetcher.fetchHomepage('file:///etc/passwd')).rejects.toThrow(
      'Only public HTTP or HTTPS website URLs are supported',
    );
  });
});
