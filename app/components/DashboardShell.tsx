"use client";

import { DashboardTopbar } from "./DashboardTopbar";
import { Footer } from "./Footer";

interface DashboardShellProps {
  children: React.ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-slate-50">

      <DashboardTopbar />

      <main
        id="main-content"
        className="flex-1 overflow-y-auto focus:outline-none"
        tabIndex={-1}
      >
        <div className="p-4 sm:p-6">
          {children}
        </div>

        <Footer />
      </main>

    </div>
  );
}