# Assignment 4. CORS Configuration

Code: `src/app/api/register/route.ts`
Allowed origins are read from `ALLOWED_ORIGINS` in `.env.local` (not hardcoded).

- Request with an origin that is not in the list -> 403 "CORS: origin not allowed"
- `OPTIONS` handler answers preflight requests (204 with the CORS headers)
- Only an allowed origin gets the `Access-Control-Allow-Origin` header

## How I tested (curl)

- `Origin: http://localhost:3000` -> 200 and the Allow-Origin header
- `Origin: http://evil.example.com` -> 403
- OPTIONS request -> 204 with the CORS headers
