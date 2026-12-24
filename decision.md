# Backend decisions

This folder contains the API and data layer. I chose NestJS to keep controllers, authentication, billing, audits, and administration separated into modules. PostgreSQL stores accounts, projects, schedules, audit runs, findings, and subscriptions. Prisma owns the schema and migrations; connection configuration lives in `prisma.config.ts` for the installed Prisma version.

## Accounts and access

Passwords are hashed with bcrypt. The API issues short-lived access JWTs in HttpOnly cookies and rotates random refresh tokens. Only refresh-token hashes are stored in the database, and logout, password reset, and account disable revoke sessions. Admin status is assigned by a trusted database operator; users cannot grant themselves that role through the API.

There is no email-provider dependency. Password recovery uses a one-hour, single-use token and a mock email service that logs the reset link in the backend. This is convenient for development but must be replaced with a real email provider before production, and reset links should not be exposed in production logs.

## Plans and payments

Billing uses a mock provider rather than collecting payment details. The mock checkout and fake-pay action let the application exercise the same signed subscription-event handling without a gateway account or real charges. It is not a real payment integration.

The API enforces the plan rules: Free supports one website and a daily schedule, Pro supports ten websites and an hourly minimum, and Business has no website cap with a 15-minute minimum and higher queue priority. Paid plans enable AI suggestions. When a plan is downgraded or expires, website and report data are kept; schedules beyond the new plan's capacity are paused instead of deleting customer data.

## Audits and background work

PostgreSQL stores the audit run before it is sent to BullMQ. Redis is required for BullMQ workers and scheduled audit dispatch. Redis can be hosted separately; Docker is not required, but the configured Redis URL must be reachable from the backend. Jobs use stable audit IDs, bounded batches, retries, and exponential backoff so queued work can be redispatched after a backend restart.

Before saving a website, the API validates that it is a live public site. The crawler checks the homepage and no more than five same-host internal pages. It limits redirects, time, and response size, checks public DNS addresses, sends a clear user agent, and applies robots.txt rules before crawling. An audit records HTTP status, HTTPS, response time and size, page metadata, headings, image alt text, internal links, structured data, robots.txt, and sitemap.xml. PageSpeed Insights is not included because it is optional and requires a separate key.

AI analysis receives audit measurements and rule-based findings, not the fetched raw HTML. AI is optional and requires a provider key and model in this backend's environment. Free accounts do not receive AI suggestions. Lighthouse is a separate Chrome-based check and requires a reachable browser runtime and an authorized host allowlist.

## Report scores

SEO, performance, accessibility, security, and technical health each start at 100. Findings subtract 25 points for critical severity, 15 for high, 8 for medium, 3 for low, and 1 for informational severity. Category scores cannot fall below zero. The overall score is the rounded average of the five category scores. These are transparent application estimates, not Google's ranking scores or Lighthouse scores.

## Configuration and deployment

The API uses `backend/.env`; the frontend has its own public API URL setting. Keep database credentials, authentication secrets, billing secrets, and AI provider keys out of frontend variables and source control. `AUTH_SECRET` and `DATABASE_URL` are required. Redis is needed to process background work. AI, mock billing's separate webhook secret, and Lighthouse settings are optional depending on which features are used.

Schema changes are recorded as Prisma migrations. Review and back up a production database before running `npm run prisma:deploy`; this project does not apply migrations automatically when the server starts.
