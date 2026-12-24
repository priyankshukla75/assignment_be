import { IssueSeverity, Prisma } from '../generated/prisma/client.js';
import { parse } from 'parse5';
import type { WebsiteResponse } from './safe-website-fetcher.js';

type HtmlNode = {
  nodeName: string;
  tagName?: string;
  value?: string;
  attrs?: { name: string; value: string }[];
  childNodes?: HtmlNode[];
};

export type Finding = {
  category: string;
  code: string;
  title: string;
  description: string;
  severity: IssueSeverity;
  actualValue: string | null;
  expectedValue: string | null;
  recommendation: string;
  evidence: Prisma.InputJsonValue;
};

export function extractHomepageMetadata(html: string) {
  const document = inspectHtml(html);
  return {
    title: document.title,
    description: document.description,
    canonical: document.canonical,
    h1Count: document.h1Count,
  };
}

export function analyzeHomepage(response: WebsiteResponse): Finding[] {
  const findings: Finding[] = [];
  const contentType = headerValue(response, 'content-type');

  if (response.statusCode < 200 || response.statusCode >= 300) {
    findings.push({
      category: 'TECHNICAL',
      code: 'HTTP_STATUS',
      title: `Homepage returned HTTP ${response.statusCode}`,
      description: 'The homepage response was not a successful 2xx response.',
      severity:
        response.statusCode >= 500 ? IssueSeverity.HIGH : IssueSeverity.MEDIUM,
      actualValue: String(response.statusCode),
      expectedValue: '2xx',
      recommendation:
        'Make sure the canonical homepage responds successfully to visitors and crawlers.',
      evidence: { statusCode: response.statusCode },
    });
  }
  if (
    !contentType.includes('text/html') &&
    !contentType.includes('application/xhtml+xml')
  ) {
    findings.push({
      category: 'TECHNICAL',
      code: 'HTML_CONTENT_TYPE',
      title: 'Homepage did not return HTML',
      description:
        'The homepage response does not use an HTML content type, so page metadata could not be checked.',
      severity: IssueSeverity.MEDIUM,
      actualValue: contentType || 'not provided',
      expectedValue: 'text/html or application/xhtml+xml',
      recommendation:
        'Serve the website homepage as HTML if it is intended to be indexed.',
      evidence: { statusCode: response.statusCode, contentType },
    });
    return findings;
  }
  const contentEncoding = headerValue(
    response,
    'content-encoding',
  ).toLowerCase();
  if (contentEncoding && contentEncoding !== 'identity') {
    findings.push({
      category: 'TECHNICAL',
      code: 'HTML_CONTENT_ENCODING',
      title: 'Compressed homepage response could not be inspected',
      description:
        'The homepage returned compressed content that this audit does not decode.',
      severity: IssueSeverity.LOW,
      actualValue: contentEncoding,
      expectedValue: 'identity encoding',
      recommendation:
        'Allow identity encoding for the audit request or inspect the page through a decompression-capable worker.',
      evidence: { contentEncoding },
    });
    return findings;
  }

  const page = inspectHtml(response.body);
  const {
    title,
    description,
    canonical,
    h1Count,
    missingAltCount,
    missingAlt,
  } = page;

  if (!title) {
    findings.push(
      finding(
        'SEO',
        'TITLE_MISSING',
        'Page title is missing',
        'The homepage has no non-empty title element.',
        IssueSeverity.HIGH,
        null,
        'A descriptive title',
        'Add a concise, unique title that describes the homepage.',
        { title },
      ),
    );
  } else if (title.length > 60) {
    findings.push(
      finding(
        'SEO',
        'TITLE_LONG',
        'Page title is longer than 60 characters',
        'Long titles may be truncated in search results.',
        IssueSeverity.LOW,
        `${title.length} characters`,
        'About 60 characters or fewer',
        'Shorten the title while keeping its main topic and brand.',
        { title, length: title.length },
      ),
    );
  }
  if (!description) {
    findings.push(
      finding(
        'SEO',
        'DESCRIPTION_MISSING',
        'Meta description is missing',
        'The homepage does not provide a non-empty meta description.',
        IssueSeverity.MEDIUM,
        null,
        'A unique summary of the homepage',
        'Add a concise description that accurately summarizes the page.',
        { description },
      ),
    );
  }
  if (h1Count === 0) {
    findings.push(
      finding(
        'SEO',
        'H1_MISSING',
        'Main heading is missing',
        'No H1 heading was found in the homepage HTML.',
        IssueSeverity.MEDIUM,
        '0 H1 elements',
        'At least one descriptive H1',
        'Add a clear main heading that describes the page content.',
        { h1Count },
      ),
    );
  } else if (h1Count > 1) {
    findings.push(
      finding(
        'SEO',
        'H1_MULTIPLE',
        'Multiple H1 headings found',
        'The homepage has more than one H1 element.',
        IssueSeverity.LOW,
        `${h1Count} H1 elements`,
        'One primary H1 heading',
        'Review the heading outline and keep one clear primary heading where appropriate.',
        { h1Count },
      ),
    );
  }
  if (!canonical) {
    findings.push(
      finding(
        'SEO',
        'CANONICAL_MISSING',
        'Canonical URL is missing',
        'No canonical link was found in the homepage head.',
        IssueSeverity.LOW,
        null,
        'One canonical URL',
        'Add a canonical link pointing to the preferred homepage URL.',
        { canonical },
      ),
    );
  }
  if (missingAltCount > 0) {
    const imageSources = missingAlt.slice(0, 10);
    findings.push(
      finding(
        'ACCESSIBILITY',
        'IMAGE_ALT_MISSING',
        'Images are missing alternative text',
        `${missingAltCount} image(s) do not have an alt attribute.`,
        IssueSeverity.MEDIUM,
        `${missingAltCount} images`,
        'Alternative text on informative images',
        'Add meaningful alt text to informative images; use an empty alt attribute for decorative images.',
        { count: missingAltCount, imageSources },
      ),
    );
  }
  if (new URL(response.finalUrl).protocol !== 'https:') {
    findings.push(
      finding(
        'SECURITY',
        'HTTPS_NOT_USED',
        'Homepage is not using HTTPS',
        'The final homepage URL uses unencrypted HTTP.',
        IssueSeverity.HIGH,
        'HTTP',
        'HTTPS',
        'Configure HTTPS and redirect the HTTP homepage to its HTTPS equivalent.',
        { finalUrl: response.finalUrl },
      ),
    );
  } else if (!headerValue(response, 'strict-transport-security')) {
    findings.push(
      finding(
        'SECURITY',
        'HSTS_MISSING',
        'HSTS header is missing',
        'The HTTPS response does not include Strict-Transport-Security.',
        IssueSeverity.LOW,
        null,
        'Strict-Transport-Security response header',
        'Consider enabling HSTS after confirming all relevant subdomains support HTTPS.',
        { header: 'strict-transport-security' },
      ),
    );
  }
  return findings;
}

function finding(
  category: string,
  code: string,
  title: string,
  description: string,
  severity: IssueSeverity,
  actualValue: string | null,
  expectedValue: string,
  recommendation: string,
  evidence: Prisma.InputJsonValue,
): Finding {
  return {
    category,
    code,
    title,
    description,
    severity,
    actualValue,
    expectedValue,
    recommendation,
    evidence,
  };
}

function headerValue(response: WebsiteResponse, name: string): string {
  const value = response.headers[name];
  return Array.isArray(value) ? value.join(', ') : (value ?? '');
}

function inspectHtml(html: string) {
  const root = parse(html) as HtmlNode;
  const stack: HtmlNode[] = [root];
  let title: string | null = null;
  let description: string | null = null;
  let canonical: string | null = null;
  let h1Count = 0;
  let missingAltCount = 0;
  const missingAlt: string[] = [];

  while (stack.length > 0) {
    const node = stack.pop();
    if (!node) continue;

    if (node.tagName === 'title' && title === null) {
      title = textContent(node).trim() || null;
    } else if (node.tagName === 'meta' && description === null) {
      const name = attribute(node, 'name')?.toLowerCase();
      const content = attribute(node, 'content')?.trim();
      if (name === 'description' && content) description = content;
    } else if (node.tagName === 'link' && canonical === null) {
      const rel = attribute(node, 'rel')?.toLowerCase().split(/\s+/) ?? [];
      const href = attribute(node, 'href')?.trim();
      if (rel.includes('canonical') && href) canonical = href;
    } else if (node.tagName === 'h1') {
      h1Count += 1;
    } else if (node.tagName === 'img' && attribute(node, 'alt') === undefined) {
      missingAltCount += 1;
      if (missingAlt.length < 10) {
        missingAlt.push(attribute(node, 'src') ?? '(source missing)');
      }
    }

    const children = node.childNodes ?? [];
    for (let index = children.length - 1; index >= 0; index -= 1) {
      stack.push(children[index]);
    }
  }

  return {
    title,
    description,
    canonical,
    h1Count,
    missingAltCount,
    missingAlt,
  };
}

function textContent(node: HtmlNode): string {
  const texts: string[] = [];
  const stack: HtmlNode[] = [];
  const rootChildren = node.childNodes ?? [];
  for (let index = rootChildren.length - 1; index >= 0; index -= 1) {
    stack.push(rootChildren[index]);
  }
  while (stack.length > 0) {
    const child = stack.pop();
    if (!child) continue;
    if (child.nodeName === '#text') {
      texts.push(child.value ?? '');
      continue;
    }
    const children = child.childNodes ?? [];
    for (let index = children.length - 1; index >= 0; index -= 1) {
      stack.push(children[index]);
    }
  }
  return texts.join('');
}

function attribute(node: HtmlNode, name: string): string | undefined {
  return node.attrs?.find((item) => item.name === name)?.value;
}
