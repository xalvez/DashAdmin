import Sidebar from "@/components/dashboard/sidebar";
import Navbar from "@/components/dashboard/navbar";
import { ReactNode } from "react";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f4f7fe]" dir="rtl">
      {/* Sidebar - Handles its own fixed positioning */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex flex-col min-h-screen transition-all duration-300 lg:pr-72">
        
        <header className="sticky top-0 z-30 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
          <Navbar />
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-8 w-full overflow-x-hidden">
          {children}
        </main>
        
      </div>
    </div>
  );
}