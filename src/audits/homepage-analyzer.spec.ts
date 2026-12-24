import {
  analyzeHomepage,
  extractHomepageMetadata,
} from './homepage-analyzer.js';
import type { WebsiteResponse } from './safe-website-fetcher.js';

function response(html: string, url = 'http://example.com'): WebsiteResponse {
  return {
    finalUrl: url,
    statusCode: 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      ...(url.startsWith('https:')
        ? { 'strict-transport-security': 'max-age=31536000' }
        : {}),
    },
    body: html,
    responseTimeMs: 120,
    htmlBytes: Buffer.byteLength(html, 'utf8'),
  };
}

describe('homepage analysis', () => {
  it('detects missing metadata, heading, image alt, and HTTPS with real evidence', () => {
    const findings = analyzeHomepage(
      response('<html><head></head><body><img src="/logo.png"></body></html>'),
    );
    const codes = findings.map((issue) => issue.code);

    expect(codes).toEqual(
      expect.arrayContaining([
        'TITLE_MISSING',
        'DESCRIPTION_MISSING',
        'H1_MISSING',
        'CANONICAL_MISSING',
        'IMAGE_ALT_MISSING',
        'HTTPS_NOT_USED',
      ]),
    );
    expect(
      findings.find((issue) => issue.code === 'IMAGE_ALT_MISSING')?.evidence,
    ).toMatchObject({
      count: 1,
      imageSources: ['/logo.png'],
    });
  });

  it('does not report missing metadata when the page contains it', () => {
    const html =
      '<head><title>Acme</title><meta name="description" content="A summary"><link rel="canonical" href="https://example.com"></head><body><h1>Acme</h1><img src="/logo.png" alt="Acme"></body>';
    const result = analyzeHomepage(response(html, 'https://example.com'));

    expect(result).toEqual([]);
    expect(extractHomepageMetadata(html)).toEqual({
      title: 'Acme',
      description: 'A summary',
      canonical: 'https://example.com',
      h1Count: 1,
    });
  });

  it('reports both response status and unexpected content type', () => {
    const result = analyzeHomepage({
      ...response('not html'),
      statusCode: 404,
      headers: { 'content-type': 'application/json' },
    });

    expect(result.map((issue) => issue.code)).toEqual([
      'HTTP_STATUS',
      'HTML_CONTENT_TYPE',
    ]);
  });

  it('does not parse compressed response bytes as HTML', () => {
    const result = analyzeHomepage({
      ...response('<title>Acme</title>', 'https://example.com'),
      headers: {
        'content-type': 'text/html',
        'content-encoding': 'gzip',
      },
    });

    expect(result.map((issue) => issue.code)).toEqual([
      'HTML_CONTENT_ENCODING',
    ]);
  });

  it('decodes entities in title text', () => {
    expect(
      extractHomepageMetadata('<title>Acme &amp; shop</title>').title,
    ).toBe('Acme & shop');
  });
});
