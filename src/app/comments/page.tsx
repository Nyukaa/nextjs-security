import createDOMPurify from "dompurify"; // 6.2
import { JSDOM } from "jsdom"; // 6.2

// 6.2 on the server there is no window, so jsdom gives DOMPurify a DOM to work with
const DOMPurify = createDOMPurify(
  new JSDOM("").window as unknown as Parameters<typeof createDOMPurify>[0],
);

// 6.1 VULNERABLE: the comment is rendered as raw HTML. For learning only, never deploy.
// 6.2 Fixed: the comment is sanitized with DOMPurify before it is rendered.
export default function CommentPage() {
  const comment = "<img src='x' onerror='alert(\"XSS\")'>";

  // 6.2 DOMPurify removes all dangerous HTML (like onerror) and keeps the safe parts
  const sanitized = DOMPurify.sanitize(comment);

  return <div dangerouslySetInnerHTML={{ __html: sanitized }} />;
}

// 6.1 What the attack does:
// The browser tries to load the image from the address "x". This fails, so it runs
// the onerror code, and the alert shows up. The attacker's JavaScript runs in the
// user's browser, with the rights of our site (this is XSS).
// In a real attack the code could send data to the attacker's server, change the
// page or do actions as the user. The session cookie is HttpOnly, so
// document.cookie can not read it, but other cookies and the page content can be stolen.
