import Sidebar from "@/components/dashboard/sidebar";
import Navbar from "@/components/dashboard/navbar";
import { ReactNode } from "react";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#f4f7fe]" dir="rtl">
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col transition-all duration-300 lg:pr-64">
        
        <header className="sticky top-0 z-20 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
          <Navbar />
        </header>

        {/* Page Content - Removed max-w constraints for Full Width */}
        <main className="flex-1 p-4 md:p-8 overflow-x-hidden w-full">
          {children}
        </main>
        
      </div>
    </div>
  );
}