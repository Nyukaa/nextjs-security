// DATABASE_URL has no NEXT_PUBLIC_ prefix, so Next.js keeps it on the server only.
// It contains credentials to the database. If it reached the browser, anyone could
// read it in the page source or DevTools and connect to the database directly.
// NEXT_PUBLIC_APP_NAME is safe to expose: Next.js inlines NEXT_PUBLIC_ variables
// into the client bundle at build time, and an app name is public information anyway.

export default function Home() {
  const databaseUrl = process.env.DATABASE_URL;
  const appName = process.env.NEXT_PUBLIC_APP_NAME;

  // This is a Server Component, so these logs appear in the terminal, not in the browser.
  // console.log("DATABASE_URL:", databaseUrl);
  console.log("NEXT_PUBLIC_APP_NAME:", appName);

  // Only the public value is rendered. Never render DATABASE_URL.
  return (
    <main>
      <h1>{appName}</h1>
    </main>
  );
}
