# Lighthouse backend

The Lighthouse API is authenticated and analyzes only domains that are both in the requesting user's projects and in the operator-managed `LIGHTHOUSE_ALLOWED_HOSTS` list. Use domains you own or are authorized to test. The egress proxy blocks non-allowlisted hosts, private and loopback addresses, nonstandard ports, and unsafe DNS results.

## Configuration

Set these in `backend/.env`:

```env
REDIS_URL=redis://localhost:6379
CHROME_PATH=
LIGHTHOUSE_TIMEOUT=120000
LIGHTHOUSE_CONCURRENCY=1
LIGHTHOUSE_ALLOWED_HOSTS=your-site.example,www.your-site.example
```

Install Chrome or Chromium on the host. Leave `CHROME_PATH` empty for automatic detection, or set it to the full executable path. Add any authorized CDN hostnames needed by the site to `LIGHTHOUSE_ALLOWED_HOSTS`; all other external resources are blocked during the scan.

Lighthouse itself does not require an API key. AI recommendations are optional and require a provider key and model:

```env
AI_PROVIDER=openrouter
AI_API_KEY=your-provider-key
AI_MODEL=provider/model
AI_BASE_URL=https://openrouter.ai/api/v1
```

Alternatively, set the provider-specific key variable (`OPENROUTER_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`, or `ANTHROPIC_API_KEY`). Do not place AI keys in frontend environment variables. A non-OpenRouter provider uses its default HTTPS endpoint unless `AI_BASE_URL` is set.

Apply the database migration and start Redis before starting the backend:

```powershell
cd D:\backend\backend
npm run prisma:deploy
npm run start:dev
```

The worker runs in the NestJS process, accepts at most 30 queued/active jobs, retries once, and limits concurrency to two. Chrome is closed and its egress proxy is stopped after each job. Raw Lighthouse reports are not stored.

## API

All endpoints require the existing `siteaudit_session` authentication cookie. Requests are limited to HTTPS or HTTP URLs whose hostname exactly matches both an existing user project and `LIGHTHOUSE_ALLOWED_HOSTS`.

### Submit an analysis

`POST /api/lighthouse/analyze`

```json
{
  "url": "https://your-site.example/",
  "device": "mobile"
}
```

`device` is `mobile` or `desktop`. The response contains the analysis `id`/`jobId`, `status`, and progress.

### Status, result, and history

- `GET /api/lighthouse/status/:jobId` returns status, progress, and a failure message.
- `GET /api/lighthouse/result/:jobId` returns a completed report with category scores, metrics, and mapped audits.
- `GET /api/lighthouse/history?page=1&limit=20&url=your-site.example&device=mobile&status=completed&sort=desc` returns the current user's paginated reports.

The four category scores and metric values are mapped from Lighthouse's actual report; unavailable metrics remain `null`. AI recommendations are `null` when the selected provider is not configured or cannot return a valid response.

## Local verification

Run unit tests with `npm test`. The automated suite mocks Lighthouse and external AI requests. A real scan additionally requires Redis, Chrome/Chromium, an allowlisted authorized domain, and an applied database migration.
