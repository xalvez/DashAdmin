import { useState } from "react";
import { Bell, UserPlus } from "lucide-react";
import UserForm from "./UserForm"; // We will create this next

export default function Navbar() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
      <div className="bg-white px-8 py-5 flex justify-between items-center border-b border-gray-100">
        <h1 className="font-black text-2xl text-black">مرحباً بعودتك</h1>

        <div className="flex items-center gap-6">
          {/* Action Button instead of Search */}
          <button 
            onClick={() => setIsFormOpen(true)}
            className="flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-sm"
          >
            <UserPlus size={18} />
            <span>إضافة مستخدم جديد</span>
          </button>

          <button className="relative p-3 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
            <Bell size={20} className="text-black" />
            <span className="absolute top-3 left-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
        </div>
      </div>

      {/* Form Overlay/Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <UserForm onClose={() => setIsFormOpen(false)} />
        </div>
      )}
    </>
  );
}