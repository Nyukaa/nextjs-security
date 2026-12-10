declare const db: { query: (sql: string, params?: unknown[]) => Promise<unknown> };
// Assignment 4: OWASP analysis

export async function POST(request: Request) {
    const { username, password } = await request.json();
    const user = await db.query(
        `SELECT * FROM users WHERE username = '$annashi' AND password = '${password}'`
    );
    return Response.json({ user });
}

// FINDINGS (OWASP Top 10:2025)
//
// A05 - Injection
// The password is put directly into the SQL string with ${password}.
// An attacker can send ' OR '1'='1 and log in without the real password.
// (Also, '$annashi' is plain text, not a variable. If it was '${username}',
// it would be a second injection point.)
//
// A04 - Cryptographic Failures
// The password is compared inside the query, so it is stored as plain text, not hashed.
// SELECT * and Response.json({ user }) also send the whole user row,
// including the password, back to the client.
//
// A07 - Authentication Failures
// No rate limiting, no session or token after login, no MFA.
//
// A10 - Mishandling of Exceptional Conditions
// No try/catch and no input validation. Invalid JSON or a database error
// can crash the route or leak details.
//
// A09 - Security Logging and Alerting Failures
// Failed login attempts are not logged, so an attack cannot be noticed.
//
// A06 - Insecure Design
// The login flow has no security controls by design: no validation,
// no rate limiting, no password hashing, no session.