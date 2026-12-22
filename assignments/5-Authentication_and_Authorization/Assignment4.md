# Assignment 4 - Session management

I set the JWT strategy in src/auth.ts with maxAge 24 hours.
I added the jwt and session callbacks, so the user id and role are in the token
and in the session object. The password is not in the token.

Test: I logged in with curl and checked the session in a Server Component
with auth() (a temporary page /session-test).
Result: the session has id, email and role, and the cookie expires after 24 hours.
Without a cookie, the session is null.
