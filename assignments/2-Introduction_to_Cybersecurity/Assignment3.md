# Assignment 3. Security headers

Added to `next.config.ts` (applied to all routes via `headers()`):

- `X-Content-Type-Options: nosniff` - stops the browser from guessing content types (MIME sniffing)
- `X-Frame-Options: DENY` - the page cannot be shown in an iframe (clickjacking protection)
- `Referrer-Policy: strict-origin-when-cross-origin` - limits how much URL information is sent to other sites

Verified with `curl -I http://localhost:3000`: all three headers are in the response.
