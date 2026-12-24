import { Logger } from '@nestjs/common';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PerformanceAnalysisService } from './performance-analysis.service.js';
import type { WebsiteResponse } from './safe-website-fetcher.js';

const websiteResponse: WebsiteResponse = {
  finalUrl: 'https://example.com/',
  statusCode: 200,
  headers: { 'content-type': 'text/html' },
  body: '<html>private page content</html>',
  responseTimeMs: 180,
  htmlBytes: 33,
};

describe('OpenRouter performance analysis', () => {
  beforeEach(() => {
    vi.stubEnv('DATABASE_URL', 'postgresql://user:password@localhost:5432/siteaudit');
    vi.stubEnv('AUTH_SECRET', 'a'.repeat(32));
    vi.stubEnv('FRONTEND_URL', 'http://localhost:3000');
    vi.stubEnv('AI_PROVIDER', 'openrouter');
    vi.stubEnv('AI_API_KEY', 'test-openrouter-key');
    vi.stubEnv('AI_MODEL', 'test/provider-model');
    vi.stubEnv('AI_BASE_URL', 'https://openrouter.ai/api/v1');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('returns a structured analysis without sending the homepage HTML', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          choices: [
            {
              message: {
                content: JSON.stringify({
                  summary: 'The homepage returned quickly with a small HTML response.',
                  recommendations: ['Measure field performance before making larger changes.'],
                }),
              },
            },
          ],
        }),
        { status: 200 },
      ),
    );
    vi.stubGlobal('fetch', fetchMock);

    const result = await new PerformanceAnalysisService().analyze(
      websiteResponse,
      [],
    );

    expect(result).toMatchObject({
      status: 'complete',
      responseTimeMs: 180,
      htmlBytes: 33,
      model: 'test/provider-model',
      summary: 'The homepage returned quickly with a small HTML response.',
    });
    expect(fetchMock).toHaveBeenCalledWith(
      'https://openrouter.ai/api/v1/chat/completions',
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: 'Bearer test-openrouter-key',
        }),
      }),
    );
    const requestBody = JSON.parse(fetchMock.mock.calls[0][1].body as string);
    expect(requestBody.messages[1].content).not.toContain('private page content');
  });

  it('reports missing model configuration without making an upstream request', async () => {
    vi.stubEnv('AI_API_KEY', '');
    vi.stubEnv('AI_MODEL', '');
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const result = await new PerformanceAnalysisService().analyze(
      websiteResponse,
      [],
    );

    expect(result.status).toBe('not_configured');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns an explicit failure when the configured provider rejects the request', async () => {
    vi.spyOn(Logger.prototype, 'error').mockImplementation(() => undefined);
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response(null, { status: 503 })),
    );

    const result = await new PerformanceAnalysisService().analyze(
      websiteResponse,
      [],
    );

    expect(result).toMatchObject({
      status: 'failed',
      message: expect.stringContaining('configured AI provider'),
    });
  });
});
