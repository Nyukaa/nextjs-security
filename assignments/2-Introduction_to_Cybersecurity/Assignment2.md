# Assignment 2. Environment variables

- Created `.env.local` with DATABASE_URL, API_SECRET_KEY, NEXT_PUBLIC_APP_NAME (placeholders)
- `.env.local` is in `.gitignore`
- Server Component: `app/page.tsx` (logs both variables, renders only NEXT_PUBLIC_APP_NAME)

## Verification

- `window.process.env` in DevTools: undefined
- DATABASE_URL not found in page source
- DATABASE_URL not found in the Network response
