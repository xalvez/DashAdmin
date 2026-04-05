"use client";
import { useRouter, usePathname } from "next/navigation";
import { LayoutDashboard, Stethoscope, MessageSquare, Image as ImageIcon, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "الصفحة الرئيسية", path: "/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "الأطباء", path: "/dashboard/doctors", icon: <Stethoscope size={20} /> },
    { name: "الأسئلة", path: "/dashboard/questions", icon: <MessageSquare size={20} /> },
    { name: "الوسائط", path: "/dashboard/media", icon: <ImageIcon size={20} /> },
  ];

  const handleLogout = () => {
    document.cookie = "auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00";
    router.push("/auth/login");
  };

  return (
    <>
      {/* Mobile Toggle Button - Floating or inside Navbar */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 right-4 z-[60] p-2 bg-[#0F2645] text-white rounded-xl shadow-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed right-0 top-0 h-screen bg-[#0F2645] text-white flex flex-col justify-between p-6 z-50
        transition-transform duration-300 ease-in-out w-72
        ${isOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}
      `}>
        <div>
          <div className="mb-10 px-2">
             <h2 className="text-2xl font-black text-blue-500">طباباتي</h2>
             <p className="text-xs text-gray-400 mt-1">لوحة الإدارة</p>
          </div>

          <nav className="space-y-1">
            {links.map((link) => {
              const isActive = pathname === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => {
                    router.push(link.path);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-4 p-3.5 cursor-pointer rounded-xl transition-all group ${
                    isActive 
                    ? "bg-blue-600 text-white shadow-lg" 
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className={isActive ? "text-white" : "text-blue-500 group-hover:text-white"}>
                    {link.icon}
                  </span>
                  <span className="text-sm font-medium">{link.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <button 
          onClick={handleLogout} 
          className="flex items-center gap-4 p-3.5 text-gray-400 hover:text-red-400 cursor-pointer hover:bg-red-400/10 rounded-xl transition-all"
        >
          <LogOut size={20} />
          <span className="text-sm font-medium">تسجيل الخروج</span>
        </button>
      </aside>
    </>
  );
}