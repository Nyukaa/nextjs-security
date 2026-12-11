# Assignment 2. Rate limiting

Code: `src/lib/ratelimit.ts` and `src/app/api/register/route.ts`

Upstash Redis, sliding window: 5 requests per 10 seconds per IP.
The Upstash credentials are in `.env.local` (not in Git).

## How I tested

Sent 7 requests in a row with a curl loop -> 200 five times, then 429 (Too many requests) two times.
