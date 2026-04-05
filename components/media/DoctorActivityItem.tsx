"use client";

import { useEffect } from "react";
import { Doctor } from "@/types/doctor";
import { useDoctorActivity } from "@/hooks/useDoctorActivity";
import placeholderfemale from "@/assets/images/placeholderfemale.jpg";
import placeholdermale from "@/assets/images/placeholdermale.jpg";

interface Props {
  doctor: Doctor;
  selectedId: string;
  onSelectDoctor: (doctor: Doctor) => void;
}

export default function DoctorActivityItem({
  doctor,
  selectedId,
  onSelectDoctor,
}: Props) {
  const hasActivity = useDoctorActivity(doctor);
  const IMAGE_BASE_URL = "http://192.168.1.132:9000";
  const isActive = doctor.doctorId === selectedId;
  console.log(
    "Render doctor:",
    doctor.firstName,
    doctor.lastName,
    "Activity:",
    hasActivity,
  );

  const getDoctorImage = (doctor: Doctor): string => {
    if (!doctor.image) {
      // Use gender-specific placeholder
      return doctor.gender === "female"
        ? placeholderfemale.src
        : placeholdermale.src;
    }
    // Replace localhost with production server
    return doctor.image.replace("http://localhost:9000", IMAGE_BASE_URL);
  };

  

  return (
    <div
      onClick={() => onSelectDoctor(doctor)}
      className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer ${
        isActive ? "bg-cyan-50" : "hover:bg-slate-50"
      }`}
    >
      <div className="relative">
        <img
          src={getDoctorImage(doctor)} // guaranteed string
          alt={doctor.fullName}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.src =
              doctor.gender === "female"
                ? placeholderfemale.src
                : placeholdermale.src;
          }}
          className="w-12 h-12 rounded-full object-cover"
        />

        {hasActivity && (
          <div className="absolute -top-1 -left-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></div>
        )}
      </div>

      <div>
        <p className="text-sm font-bold">
          {doctor.firstName} {doctor.lastName}
        </p>

        <p className="text-xs text-slate-400">
          {doctor.publicSpecialization || "Doctor"}
        </p>
      </div>
    </div>
  );
}
