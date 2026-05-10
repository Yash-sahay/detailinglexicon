"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { name: "Dashboard", href: "/admin/dashboard" },
  { name: "Bookings", href: "/admin/bookings" },
  { name: "Customers", href: "/admin/customers" },
  { name: "Revenue", href: "/admin/revenue" },
  { name: "Services", href: "/admin/services" },
  { name: "Analytics", href: "/admin/analytics" },
  { name: "Employees", href: "/admin/employees" },
  { name: "Settings", href: "/admin/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside style={{ height: "100vh"}} className="hidden w-72 border-r border-white/10 bg-zinc-950 p-6 lg:flex flex-col justify-between">
      <div>
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-600 text-xl ">
            D
          </div>

          <div>
            <h1 className="text-lg  tracking-wide">
              DETAILING
            </h1>

            <p className="text-sm text-violet-400">
              LEXICON ADMIN
            </p>
          </div>
        </div>

        <nav className="space-y-3">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`block rounded-2xl px-4 py-3 transition-all ${
                pathname === item.href
                  ? "bg-violet-600 text-white"
                  : "bg-white/5 text-zinc-300 hover:bg-white/10"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
      <div className="rounded-3xl bg-gradient-to-br from-violet-600 to-fuchsia-600 p-5"><p className="text-sm text-white/80">Monthly Performance</p><h2 className="mt-2 text-3xl ">94%</h2><p className="mt-2 text-sm text-white/70">Your business is growing faster than last month.</p></div>
    </aside>
  );
}