# Assignment 6 - Data exposure in /api/users/[id]

First version used findUnique without select. The response included
the password and createdAt. This is excessive data exposure (OWASP A04).

Fix: select only id, email, name, role. Added a 400 for a wrong id,
a 404 for a missing user and try/catch with a generic 500.

Before: {"user":{"id":1,"email":"anna.test@example.com","password":"testpassword123","name":"Anna Test","role":"user","createdAt":"2026-12-15T12:03:56.248Z"}}
After: {"user":{"id":1,"email":"anna.test@example.com","name":"Anna Test","role":"user"}}
