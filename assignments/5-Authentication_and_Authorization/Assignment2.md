# Assignment 2 - Login with bcrypt.compare

I changed /api/login to use bcrypt.compare(password, user.password)
instead of a plain text comparison.

Test 1: user registered after hashing, correct password. Result: 200.
Test 2: same user, wrong password. Result: 401 Invalid credentials.
The old user with a plain text password can not log in anymore (401).

The error message is the same for a wrong email and a wrong password.
