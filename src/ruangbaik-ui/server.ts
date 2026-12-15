import "server-only";
import { cookies } from "next/headers";
import { SIDEBAR_COOKIE } from "./components/nav";

/** Baca pilihan sidebar dari cookie (server component / layout). */
export async function getSidebarCollapsed(): Promise<boolean> {
  return (await cookies()).get(SIDEBAR_COOKIE)?.value === "collapsed";
}
