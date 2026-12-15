import { AppShell, ContextSelect, filterNav } from "@/ruangbaik-ui";
import { getSidebarCollapsed } from "@/ruangbaik-ui/server";
import { DEMO_NAV } from "../nav";

// Demo: data pengguna & izin palsu. Di app sungguhan ambil dari sesi (Auth.js) dan RBAC.
const permissions = new Set(["notifications.view", "assets.view", "finance.view", "employees.view"]);

export default async function DemoLayout({ children }: { children: React.ReactNode }) {
  async function switchOrg() { "use server"; /* demo: tidak melakukan apa-apa */ }
  async function logout() { "use server"; /* demo: di app sungguhan panggil signOut() */ }

  return (
    <AppShell
      nav={filterNav(DEMO_NAV, permissions)}
      brand={{ appLabel: "Demo Kit UI", homeHref: "/dashboard" }}
      user={{ name: "Sahabat Baik", subtitle: "sahabat@ruangbaik.com" }}
      sidebarCollapsed={await getSidebarCollapsed()}
      topbarStart={
        <ContextSelect
          action={switchOrg}
          selected="rb"
          options={[{ id: "rb", name: "Yayasan Ruang Baik Bersama" }, { id: "rbm", name: "Ruang Baik Madiun" }]}
        />
      }
      logoutAction={logout}
      footer="Ruang Baik UI · Yayasan Ruang Baik Bersama"
    >
      {children}
    </AppShell>
  );
}
