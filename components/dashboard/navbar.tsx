import { Search, Bell } from "lucide-react";

export default function Navbar() {
  return (
    <div className="bg-white px-8 py-5 flex justify-between items-center border-b border-gray-100">
      {/* Title with bold black text */}
      <h1 className="font-black text-2xl text-black">مرحباً بعودتك</h1>

      <div className="flex items-center gap-6">
        {/* Redesigned Modern Search Bar */}
        <div className="relative group">
          <Search 
            size={18} 
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors" 
          />
          <input
            type="text"
            placeholder="ابحث عن مستخدمين..."
            className="bg-gray-50 border-none rounded-2xl pr-12 pl-4 py-3 w-80 text-sm font-medium text-black focus:ring-2 focus:ring-black/5 transition-all outline-none"
          />
        </div>

        {/* Notification with Badge */}
        <button className="relative p-3 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
          <Bell size={20} className="text-black" />
          <span className="absolute top-3 left-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>
    </div>
  );
}