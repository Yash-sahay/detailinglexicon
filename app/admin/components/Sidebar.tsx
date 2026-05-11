"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useAppSelector } from "@/app/redux/hooks";

const navigationSuperAdmin = [
    { name: "Dashboard", href: "/admin/dashboard" },
    { name: "Bookings", href: "/admin/bookings" },
    { name: "Customers", href: "/admin/customers" },
    { name: "Revenue", href: "/admin/revenue" },
    { name: "Services", href: "/admin/services" },
    { name: "Analytics", href: "/admin/analytics" },
    { name: "Employees", href: "/admin/employees" },
    { name: "Settings", href: "/admin/settings" },
];

const navigationManager = [
    { name: "Bookings", href: "/admin/bookings" },
    { name: "Customers", href: "/admin/customers" },
    { name: "Services", href: "/admin/services" },
    { name: "Analytics", href: "/admin/analytics" },
    { name: "Employees", href: "/admin/employees" },
];

const navigationEmployee = [
    { name: "Bookings", href: "/admin/bookings" },
    { name: "Services", href: "/admin/services" },
    { name: "Analytics", href: "/admin/analytics" },
    { name: "Employees", href: "/admin/employees" },
];

const getSidebarByrole = (rolename: string) => {
    switch (rolename) {
        case "superadmin":
            return navigationSuperAdmin
        case "manager":
            return navigationManager
        case "employee":
            return navigationEmployee
    
        default: 
            return []
    }
}

export default function Sidebar() {
    const user = useAppSelector((state: any) => state.auth.user);
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            {/* MOBILE TOP BAR */}
            <div
                // className="
                // sticky top-0 z-50
                // flex items-center justify-between
                // border-b border-white/10
                // bg-zinc-950/90
                // px-4 py-4
                // backdrop-blur-xl
                // lg:hidden
                // "
            >

                <button
                    onClick={() => setMobileOpen(true)}
                    className="
                    absolute
                    flex h-11 w-11 items-center justify-center
                    rounded-2xl border border-white/10
                    bg-white/5 text-white
                    transition-all hover:bg-white/10
                    "
                >
                    <Menu size={22} />
                </button>
            </div>

            {/* MOBILE OVERLAY */}
            {mobileOpen && (
                <div
                    onClick={() => setMobileOpen(false)}
                    className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm lg:hidden"
                />
            )}

            {/* SIDEBAR */}
            <aside
                className={`
                fixed left-0 top-0 z-[100]
                flex h-[100dvh] w-[85vw] max-w-[320px]
                flex-col justify-between
                border-r border-white/10
                bg-zinc-950
                p-5
                transition-transform duration-300

                lg:static lg:z-0 lg:flex lg:w-72
                lg:translate-x-0

                ${
                    mobileOpen
                        ? "translate-x-0"
                        : "-translate-x-full"
                }
                `}
            >
                <div>
                    {/* LOGO */}
                    <div className="mb-10 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-600 text-xl">
                                D
                            </div>

                            <div>
                                <h1 className="text-lg tracking-wide">
                                    DETAILING
                                </h1>

                                <p className="text-sm text-violet-400">
                                    LEXICON ADMIN
                                </p>
                            </div>
                        </div>

                        {/* CLOSE BUTTON */}
                        <button
                            onClick={() => setMobileOpen(false)}
                            className="
                            flex h-10 w-10 items-center justify-center
                            rounded-2xl border border-white/10
                            bg-white/5 text-white

                            lg:hidden
                            "
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* NAVIGATION */}
                    <nav className="space-y-3">
                        {getSidebarByrole(user?.role)?.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={() =>
                                    setMobileOpen(false)
                                }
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

                {/* FOOTER CARD */}
                <div className="mt-8 rounded-3xl bg-gradient-to-br from-violet-600 to-fuchsia-600 p-5">
                    <p className="text-sm text-white/80">
                        Monthly Performance
                    </p>

                    <h2 className="mt-2 text-3xl">
                        94%
                    </h2>

                    <p className="mt-2 text-sm text-white/70">
                        Your business is growing faster than last month.
                    </p>
                </div>
            </aside>
        </>
    );
}