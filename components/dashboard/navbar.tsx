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
import UserForm from "./UserForm";

export default function Navbar() {
  return (
    <div
      className="bg-white px-4 md:px-8 py-4 flex justify-between items-center border-b border-gray-100"
      dir="rtl"
    >
      {/* Title - Hidden on very small screens or shortened */}
      <h1 className="font-black text-lg md:text-2xl text-black truncate ml-4">
        مرحباً بعودتك
      </h1>

      <div className="flex items-center gap-3 md:gap-6">
        <Dialog>
          <DialogTrigger asChild>
            <button className="flex items-center gap-2 bg-[#14b8a6] hover:bg-[#0d9488] text-white px-4 md:px-6 py-2.5 md:py-3 rounded-2xl font-bold transition-all shadow-sm active:scale-95">
              <UserPlus size={18} />
              <span className="hidden sm:inline">اضافة مستخدم جديد</span>
            </button>
          </DialogTrigger>

          <DialogContent className="w-[95vw] sm:max-w-[650px] p-0 border-none rounded-3xl overflow-hidden bg-white">
            <DialogHeader className="sr-only">
              <DialogTitle>اضافة مستخدم جديد</DialogTitle>
              <DialogDescription>نموذج إضافة مستخدم جديد</DialogDescription>
            </DialogHeader>
            <div className="max-h-[85vh] overflow-y-auto p-2">
              <UserForm />
            </div>
          </DialogContent>
        </Dialog>

        {/* Notifications */}
        <button className="relative p-2.5 md:p-3 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
          <Bell size={20} className="text-black" />
          <span className="absolute top-2.5 left-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>
    </div>
  );
}