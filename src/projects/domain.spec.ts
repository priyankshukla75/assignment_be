import { normalizeProjectDomain } from './domain.js';

describe('normalizeProjectDomain', () => {
  it('normalizes host case and removes path, query, and fragment', () => {
    expect(
      normalizeProjectDomain(' HTTPS://Example.COM/shop?ref=home#top '),
    ).toBe('https://example.com');
  });

  it('preserves a non-default port', () => {
    expect(normalizeProjectDomain('http://example.com:8080/path')).toBe(
      'http://example.com:8080',
    );
  });

  it('rejects credentials embedded in a website URL', () => {
    expect(() =>
      normalizeProjectDomain('https://user:secret@example.com'),
    ).toThrow('Website URLs must not contain credentials');
  });
});
