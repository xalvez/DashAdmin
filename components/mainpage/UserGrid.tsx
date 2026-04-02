"use client";

import React, { useEffect, useState } from "react";
import { DoctorCard } from "@/components/dashboard/doctorcards/DoctorCard";
import { Loader2 } from "lucide-react";

// Update interface to match your API response exactly
interface ApiDoctor {
  doctorId: string;
  fullName: string;
  gender: "male" | "female";
  city: string;
  subcity: string;
  publicSpecialization: string;
  privateSpecialization: string;
  profileCompletionPercentage: number;
  image?: string;
  createdAt: string;
  phones: Array<{
    normal: string[];
    clinic: string[];
    whatsup: string[];
  }>;
}

interface UserGridProps {
  onDoctorClick?: (doctor: any) => void;
}

export default function UserGrid({ onDoctorClick }: UserGridProps) {
  const [doctors, setDoctors] = useState<ApiDoctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_APPROVED_DOCTORS_API_URL}/admin/doctors?status=approved`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        );

        if (!response.ok) throw new Error("Failed to fetch doctors");

        const result = await response.json();
        setDoctors(result.doctors.data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const getAvatar = (doctor: ApiDoctor) => {
    if (doctor.image) return doctor.image;
    return doctor.gender === "male"
      ? "https://avatar.iran.liara.run/public/boy"
      : "https://avatar.iran.liara.run/public/girl";
  };

  if (loading)
    return (
      <div className="flex justify-center p-20">
        <Loader2 className="animate-spin text-cyan-600" size={40} />
      </div>
    );
  if (error)
    return <div className="text-red-500 text-center p-10">خطأ: {error}</div>;

  return (
    <section className="w-full" dir="rtl">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-black text-[#0f2a44]">
          الأطباء المعتمدون
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
        {doctors.map((doctor) => (
          <DoctorCard
            key={doctor.doctorId}
            name={doctor.fullName}
            specialty={doctor.privateSpecialization.replace("_", " ")}
            location={`${doctor.city}، ${doctor.subcity}`}
            experience="عضو جديد" // Or calculate based on doctor.createdAt
            progress={doctor.profileCompletionPercentage}
            image={getAvatar(doctor)}
            onClick={() => onDoctorClick && onDoctorClick(doctor)}
          />
        ))}
      </div>
    </section>
  );
}
