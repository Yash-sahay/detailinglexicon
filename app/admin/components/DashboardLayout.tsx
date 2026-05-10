"use client";

import Header from "./Header";
import Sidebar from "./Sidebar";

export default function DashboardLayout({
  children,
  title,
  subtitle,
}: any) {
  return (
    <div className="min-h-screen bg-black text-white flex">
      <Sidebar />

      <main className="flex-1 
                      overflow-x-hidden
      w-full bg-gradient-to-br from-black via-zinc-950 to-black p-6 lg:p-10">
        <Header title={title} subtitle={subtitle} />

        {children}
      </main>
      
    </div>
  );
}