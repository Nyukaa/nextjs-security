# Assignment 7 - Environment audit

I made env_audit.txt with all secrets of the project: where they are stored,
where they are used and if the browser can see them.

Finding: src/app/page.tsx logged DATABASE_URL. It was visible in the terminal,
the browser console (dev) and the build output. I removed the log.

Only NEXT_PUBLIC_APP_NAME is public. .env.local is ignored by Git.

OWASP: A02 Security Misconfiguration.
