import { auth } from "@/auth";

// 5.4 temporary page, shows the session on the server
export default async function SessionTestPage() {
  const session = await auth();
  return <pre>{JSON.stringify(session)}</pre>;
}
