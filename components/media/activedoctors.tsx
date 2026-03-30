"use client";

import React from "react";

interface Doctor {
  name: string;
  specialty: string;
  count: number;
  image?: string;
}

interface DoctorActivitySidebarProps {
  activeDoctors: Doctor[];
}

export default function DoctorActivitySidebar({ activeDoctors }: DoctorActivitySidebarProps) {
  return (
    <aside className="w-80 bg-white rounded-[2.5rem] p-7 shadow-sm border border-gray-100 h-fit sticky top-6" dir="rtl">
      {/* Header with high-contrast text */}
      <div className="flex items-center justify-between mb-8 px-2">
        <h3 className="font-black text-xl text-[#0f2a44] tracking-tight">
          تفاعل جديد
        </h3>
        <span className="flex h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
      </div>

      <div className="space-y-2">
        {activeDoctors.map((doc, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-4 rounded-3xl bg-transparent hover:bg-slate-50 transition-all duration-300 cursor-pointer group border border-transparent hover:border-slate-100"
          >
            <div className="flex items-center gap-4">
              {/* Avatar with Activity Badge */}
              <div className="relative">
                <img
                  src={doc.image || `https://i.pravatar.cc/150?u=${idx}`}
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-white shadow-sm transition-transform group-hover:scale-105"
                  alt={doc.name}
                />
                {doc.count > 0 && (
                  <span className="absolute -right-2 -top-2 min-w-5.5 h-5.5 px-1 bg-cyan-500 text-white text-[11px] font-black flex items-center justify-center rounded-lg border-2 border-white shadow-lg">
                    {doc.count}
                  </span>
                )}
              </div>

              {/* Text info using Tajawal style weights */}
              <div className="flex flex-col">
                <p className="font-extrabold text-[15px] text-slate-800 group-hover:text-[#0f2a44] transition-colors leading-tight">
                  {doc.name}
                </p>
                <p className="text-[11px] font-bold text-cyan-500 mt-1 opacity-90">
                  {doc.specialty}
                </p>
              </div>
            </div>

            {/* Subtle indicator bar */}
            <div className="w-1.5 h-10 rounded-full bg-slate-100 group-hover:bg-cyan-500 transition-all duration-500" />
          </div>
        ))}
      </div>
      
      {/* Optional: Simple "View All" button to match your aesthetic */}
      <button className="w-full mt-6 py-3 text-xs font-bold text-slate-400 hover:text-[#0f2a44] transition-colors">
        عرض جميع النشاطات
      </button>
    </aside>
  );
}