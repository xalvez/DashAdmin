// components/mainpage/UserGrid.tsx
"use client";

import React from "react";
import { DoctorCard } from "@/components/dashboard/doctorcards/DoctorCard";
import { MOCK_DOCTORS, Doctor } from "@/app/dashboard/doctors/data";

interface UserGridProps {
  onDoctorClick?: (doctor: Doctor) => void; // 1. Make this optional with '?'
}

export default function UserGrid({ onDoctorClick }: UserGridProps) {
  return (
    <section className="w-full" dir="rtl">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-black text-[#0f2a44]">المستخدمين الجدد</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
        {MOCK_DOCTORS.slice(0, 6).map((doctor) => (
          <DoctorCard
            key={doctor.id}
            {...doctor}
            // 2. Add a safety check: only call if the function exists
            onClick={() => onDoctorClick && onDoctorClick(doctor)}
          />
        ))}
      </div>
    </section>
  );
}