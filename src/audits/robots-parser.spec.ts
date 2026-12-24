import { describe, expect, it } from 'vitest';
import { isPathAllowedByRobots } from './robots-parser.js';

describe('robots.txt rules', () => {
  it('blocks disallowed paths and allows a more specific allowed path', () => {
    const content = `User-agent: *
Disallow: /private
Allow: /private/public
`;
    expect(isPathAllowedByRobots(content, '/private/account')).toBe(false);
    expect(isPathAllowedByRobots(content, '/private/public/page')).toBe(true);
    expect(isPathAllowedByRobots(content, '/about')).toBe(true);
  });

  it('prefers a matching crawler group over the wildcard group', () => {
    const content = `User-agent: *
Disallow: /

User-agent: SiteAuditPro
Allow: /
`;
    expect(isPathAllowedByRobots(content, '/public')).toBe(true);
  });
});
