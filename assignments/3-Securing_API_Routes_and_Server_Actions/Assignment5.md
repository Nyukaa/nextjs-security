# Assignment 5. Error Handling

Code: `src/app/api/register/route.ts`

- The whole POST logic is wrapped in `try/catch`.
- The real error is logged on the server with `console.error`.
- The client gets only a generic message: `500 {"error":"Internal Server Error"}`.
  No stack trace, database error or internal logic is sent.

## How I tested

Sent a request with a body that is not JSON (`-d 'this is not json'`).

- Response: 500 with the generic message only.
- Terminal: the real `SyntaxError` was logged by `console.error`.
