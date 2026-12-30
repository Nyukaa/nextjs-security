# Assignment 1 - XSS with dangerouslySetInnerHTML

I created src/app/comments/page.tsx and rendered the comment with
dangerouslySetInnerHTML without sanitizing.
The comment is <img src='x' onerror='alert("XSS")'>.

Result: the alert shows when I open /comments. The image fails to load and the
onerror code runs, so attacker's JavaScript runs in the user's browser.

OWASP: A03 Injection (XSS).
