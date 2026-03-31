"use client";

import { Bell, UserPlus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogHeader,
  DialogDescription,
} from "@/components/ui/dialog";
import UserForm from "./UserForm"; // The direct React Hook Form component

export default function Navbar() {
  return (
    <div
      className="bg-white px-8 py-5 flex justify-between items-center border-b border-gray-100"
      dir="rtl"
    >
      {/* Title */}
      <h1 className="font-black text-2xl text-black">مرحباً بعودتك</h1>

      <div className="flex items-center gap-6">
        {/* Shadcn Dialog for the Form */}
        <Dialog>
          <DialogTrigger asChild>
            <button className="flex items-center gap-2 bg-[#14b8a6] hover:bg-[#0d9488] text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-md active:scale-95">
              <UserPlus size={18} />
              <span>اضافة مستخدم جديد</span>
            </button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-[650px] p-0 border-none rounded-[2.5rem] overflow-hidden bg-white">
            {/* Accessibility: Title for Screen Readers */}
            <DialogHeader className="sr-only">
              {/* sr-only hides these from sight but keeps them for screen readers */}
              <DialogTitle>اضافة مستخدم جديد</DialogTitle>
              <DialogDescription>
                استخدم هذا النموذج لإضافة مستخدم جديد إلى النظام وتحديد
                صلاحياته.
              </DialogDescription>
            </DialogHeader>
            <div className="max-h-[90vh] overflow-y-auto">
              <UserForm />
            </div>
          </DialogContent>
        </Dialog>

        {/* Notifications */}
        <button className="relative p-3 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
          <Bell size={20} className="text-black" />
          <span className="absolute top-3 left-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>
    </div>
  );
}
