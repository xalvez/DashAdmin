// components/dashboard/sidebar.tsx
"use client";
import { useRouter, usePathname } from "next/navigation";
import { LayoutDashboard, Users, Stethoscope , MessageSquare, Image as ImageIcon, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "لوحة التحكم", path: "/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "الاطباء", path: "/dashboard/doctors", icon: <Stethoscope size={20} /> },
    { name: "الأسئلة", path: "/dashboard/questions", icon: <MessageSquare size={20} /> },
    { name: "الوسائط", path: "/dashboard/media", icon: <ImageIcon size={20} /> },
  ];

  const handleLogout = () => {
    document.cookie = "auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00";
    router.push("/auth/login");
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 right-4 z-50 p-2 bg-black text-white rounded-md"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Container */}
      <aside className={`
        fixed right-0 top-0 h-screen bg-[#0F2645] text-white flex flex-col justify-between p-6 z-40
        transition-transform duration-300 ease-in-out
        w-64 ${isOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}
      `}>
        <div>
          <div className="mb-10 px-2">
             <h2 className="text-xl font-bold tracking-wider uppercase text-blue-500">طباباتي</h2>
          </div>

          <nav className="space-y-2 ">
            {links.map((link) => (
              <button
                key={link.path}
                onClick={() => {
                  router.push(link.path);
                  setIsOpen(false);
                }}
                className={`w-full  cursor-pointer flex items-center gap-4 p-3 rounded-xl transition-all duration-200 ${
                  pathname === link.path 
                  ? "bg-white/10 text-blue-400 border-l-4 border-blue-500" 
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.icon}
                <span className="text-sm font-medium text-white">{link.name}</span>
              </button>
            ))}
          </nav>
        </div>

        <button 
          onClick={handleLogout} 
          className="flex items-center gap-4 p-3  cursor-pointer text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all mt-auto"
        >
          <LogOut size={20} />
          <span className="text-sm font-medium">تسجيل الخروج</span>
        </button>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}