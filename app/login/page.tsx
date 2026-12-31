import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, isSetUp, safeNext, sessionIsGood } from "../../lib/login";
import { Door } from "../../ui/Door";

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams, to = safeNext(typeof q.to === "string" ? q.to : null);
  if (sessionIsGood((await cookies()).get(COOKIE)?.value)) redirect(to);
  return <Door why={isSetUp() ? (typeof q.why === "string" ? q.why : undefined) : "setup"} to={to} />;
}
