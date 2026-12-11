# Assignment 1. Input Validation with Zod

Code: `src/app/api/register/route.ts`

Rules (Zod schema): email must be valid, password 8-50 characters, name 2-40 characters.

## How I tested (curl)

- Valid data -> 200 `{"message":"User registered"}`
- Invalid data (bad email, short password, short name) -> 400 "Invalid input" with an error message for each field
