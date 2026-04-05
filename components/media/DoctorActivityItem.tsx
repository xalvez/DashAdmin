"use client";

import { Doctor } from "@/types/doctor";
import { useDoctorActivity } from "@/hooks/useDoctorActivity";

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

  console.log(
    "Render doctor:",
    doctor.firstName,
    doctor.lastName,
    "Activity:",
    hasActivity,
  );

  return (
    <div
      onClick={() => onSelectDoctor(doctor)}
      className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer ${
        selectedId === doctor.doctorId ? "bg-cyan-50" : "hover:bg-slate-50"
      }`}
    >
      <div className="relative">
        <img
          src={doctor.image || "/doctor-placeholder.png"}
          className="w-12 h-12 rounded-xl object-cover"
        />

        {hasActivity && (
          <div className="absolute -top-1 -left-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></div>
        )}
      </div>

      <div>
        <p className="text-sm font-bold">
          {doctor.firstName} {doctor.lastName}
        </p>

        <p className="text-xs text-slate-400">{doctor.specialty || "Doctor"}</p>
      </div>
    </div>
  );
}
