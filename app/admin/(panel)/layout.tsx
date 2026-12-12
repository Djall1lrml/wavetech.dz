import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import Logo from "@/components/Logo";
import { createClient } from "@/lib/supabase-server";
import { logout } from "../actions";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/delivery", label: "Delivery & Wilayas" },
  { href: "/admin/settings", label: "Contact & Settings" },
];

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const supabase = createClient();
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) redirect("/admin/login");

  return (
    <div className="admin">
      <aside className="admin-side">
        <div className="admin-logo">
  <Logo height={44} />
</div>
        <nav>
          {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          <Link href="/" target="_blank">View store ↗</Link>
        </nav>
        <form action={logout}>
          <button className="btn ghost" style={{ color: "#fff", borderColor: "#fff" }}>Logout</button>
        </form>
      </aside>
      <section className="admin-main">{children}</section>
    </div>
  );
}
