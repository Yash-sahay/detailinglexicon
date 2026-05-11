"use client";

import { Toaster } from "@/app/components/ui/sonner";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/app/redux/hooks";
import { useEffect } from "react";

export default function DashboardLayout({
  children,
  title,
  subtitle,
}: any) {

  const router = useRouter();
  const token = useAppSelector((state: any) => state.auth.token);
  useEffect(() => {
    if (!token) {
      router.replace("/admin");
    }
  }, [token])
  return (
    <div className="min-h-screen bg-black text-white flex">
      <Sidebar />
      <Toaster />

      <main className="flex-1 
                      overflow-x-hidden
      w-full bg-gradient-to-br from-black via-zinc-950 to-black p-6 lg:p-10">
        <Header title={title} subtitle={subtitle} />

        {children}
      </main>

    </div>
  );
}