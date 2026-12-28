# Assignment 6 - Proxy and protected routes

I created src/proxy.ts (it uses authConfig). /profile needs a logged in user
(redirect to /login), /admin needs the role admin (redirect to /unauthorized).
I created the pages profile, admin and unauthorized.
The admin page checks the role again on the server, because the proxy
should not be the only check.

Tests: logged out -> /profile redirects to /login and /admin to /unauthorized.
Logged in as user -> /profile works, /admin redirects to /unauthorized.
After I changed the role to admin in Prisma Studio and logged in again -> /admin shows the users.
The old token kept the old role until I logged in again (JWT limit).
