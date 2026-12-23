# Assignment 5 - Login page with Auth.js

I changed src/app/login/page.tsx to use signIn("credentials") from next-auth/react
instead of fetch("/api/login"). It uses redirect: false, so I can show the error.

Wrong password: the page shows "Invalid credentials", no redirect.
Correct password: redirect to /profile (404 for now, the page comes in assignment 6).
The cookie authjs.session-token is set and it is HttpOnly.
