# Assignment 3. Server Action

Code: `src/app/actions/register.ts` and `src/app/register/page.tsx`

The form uses `useActionState`, so the Server Action response is shown on the page.

## How I tested (form at /register)

- Valid data -> "User registered successfully" under the form, and "New registration: ..." in the terminal
- Invalid data (password "123", name "A") -> "Invalid input" under the form.
  The browser checks (required, type="email") let this data through, so it was the server validation that rejected it.
