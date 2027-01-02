# Assignment 2 - Fix XSS with DOMPurify

I installed dompurify and jsdom and changed src/app/comments/page.tsx.
The comment is sanitized with DOMPurify.sanitize before it goes to dangerouslySetInnerHTML.

Test: the same malicious comment as in assignment 1.
Result: no alert. The DOM has <img src="x"> and the onerror handler is removed.

The course example uses "use client" with a plain DOMPurify import.
In my project this gave a 500 error, because Next.js also renders client
components on the server, where there is no window.
So I made the page a Server Component and gave DOMPurify a DOM with jsdom.

OWASP: A03 Injection (XSS).
