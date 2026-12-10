# Assignment 4. Identify OWASP risks

## Main risks

**A05 - Injection**
The `password` value is put directly into the SQL string with `${password}`.
An attacker can send `' OR '1'='1` and log in without knowing the password.
(The `username` is not used at all: `'$annashi'` is plain text, not a variable.
If it was `'${username}'`, it would be a second injection point.)

**A04 - Cryptographic Failures**
The password is compared in the query (`password = '...'`), so it is stored as plain text, not hashed.
Also, `SELECT *` and `Response.json({ user })` send the whole user row, including the password, back to the client.

**A07 - Authentication Failures**
No rate limiting (passwords can be guessed without limit), no session or token after login, no MFA.

## Other risks

**A10 - Mishandling of Exceptional Conditions**
No try/catch and no input validation. Invalid JSON or a database error can crash the route or leak details.

**A09 - Security Logging and Alerting Failures**
Failed login attempts are not logged, so an attack cannot be noticed.
