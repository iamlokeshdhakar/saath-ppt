import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { letteringAt, schools } from "../lib/decks";
import { COOKIE, sessionIsGood } from "../lib/login";
import { Desk } from "../ui/Desk";

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  if (!sessionIsGood((await cookies()).get(COOKIE)?.value)) redirect("/login");
  const show = (await searchParams).show === "clinics" ? "clinic" : "school";
  return (
    <>
      <link rel="stylesheet" href={letteringAt(show)} precedence="low" />
      <Desk all={schools} show={show} />
    </>
  );
}
