"use client";

import React, { useState } from 'react';
import { Bell, UserPlus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogHeader,
  DialogDescription,
} from "@/components/ui/dialog";
// import { UserForm } from "./DoctorForm";
import { Button } from "@/components/ui/button";
import { DoctorForm } from './DoctorForm';

export default function Navbar() {
  const [open, setOpen] = useState(false);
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
            <button className="flex items-center gap-2 cursor-pointer bg-[#14b8a6] hover:bg-[#0d9488] text-white px-4 md:px-6 py-2.5 md:py-3 rounded-2xl font-bold transition-all shadow-sm active:scale-95">
              <UserPlus size={18} />
              <span className="hidden sm:inline">اضافة مستخدم جديد</span>
            </button>
          </DialogTrigger>
          <DialogContent className="w-[95vw] sm:max-w-[720px] p-0 border-none rounded-3xl overflow-hidden bg-white shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
            {/* HEADER */}
            <div className="px-6 py-5 border-b bg-white sticky top-0 z-10">
              <DialogHeader className="space-y-1 text-right">
                <DialogTitle className="text-lg font-semibold text-gray-900">
                  إضافة طبيب جديد
                </DialogTitle>
                <DialogDescription className="text-sm text-gray-500">
                  قم بإدخال بيانات الطبيب بشكل كامل
                </DialogDescription>
              </DialogHeader>
            </div>

            {/* BODY */}
            <div className="bg-[#f8fafc]">
              <div className="max-h-[80vh] overflow-y-auto px-6 py-6">
                {/* <UserForm /> */}<DoctorForm onClose={() => setOpen(false)} />
              </div>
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
