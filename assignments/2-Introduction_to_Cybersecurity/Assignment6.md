# Assignment 6. Threat modeling (STRIDE)

**Target:** a typical website login page (email + password form, session cookie after login).

## S - Spoofing (pretending to be someone else)

- **Threat:** An attacker logs in as another user with stolen passwords from other data leaks (credential stuffing) or by guessing weak passwords.
- **Mitigation:** Rate limiting on the login route, multi-factor authentication (MFA), strong password rules, and store passwords only as hashes (bcrypt or argon2).

## T - Tampering (changing data)

- **Threat:** An attacker changes data in the login request or in the session cookie (for example, changes the user id or role), or changes the request on the way to the server on public Wi-Fi.
- **Mitigation:** Use HTTPS with HSTS, signed and `HttpOnly` session cookies, validate all input on the server, and add CSRF protection.

## R - Repudiation (denying an action)

- **Threat:** A user says "I did not log in or change my password", and there is no proof either way because the system does not keep records.
- **Mitigation:** Write audit logs for login attempts, password changes, and logouts (time, user id, IP address, result). Protect the logs from changes and never put passwords in them.

## I - Information Disclosure (seeing data you should not see)

- **Threat:** Error messages like "this email does not exist" or "wrong password" show which emails have accounts (user enumeration). Passwords can also leak through logs or URLs.
- **Mitigation:** Use one general message such as "Invalid email or password". Never send passwords in the URL or write them to logs. Hash passwords in the database and return only the needed fields from the API.

## D - Denial of Service (making the service unavailable)

- **Threat:** An attacker sends thousands of login requests per second and overloads the server. Hashing is slow, so this is easy to do. Another way is to lock real users out by making many failed attempts on their accounts.
- **Mitigation:** Rate limiting per IP and per account, CAPTCHA after several failed attempts, a short temporary delay instead of a permanent lockout, and a CDN or firewall in front of the app.

## E - Elevation of Privilege (getting more rights)

- **Threat:** A normal user becomes an admin, for example by sending `role: "admin"` in the request, by opening admin URLs directly, or by using SQL injection in the login query.
- **Mitigation:** Never trust a role sent by the client, check permissions on the server for every request, use the least privilege principle, and use parameterized queries.
