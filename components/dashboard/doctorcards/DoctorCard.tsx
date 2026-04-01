"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Briefcase,
  ExternalLink,
  Award,
  ChevronLeft,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface DoctorProps {
  name: string;
  location?: string;
  experience: string;
  specialty: string;
  progress: number;
  image?: string;
  onClick?: () => void;
}

export function DoctorCard({
  name,
  location,
  experience,
  specialty,
  progress,
  image,
  onClick,
}: DoctorProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="group relative bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-cyan-200 transition-all duration-500 flex flex-col justify-between min-h-[320px] w-full"
      dir="rtl"
    >
      {/* 1. Profile Header */}
      <div className="flex items-start gap-4">
        <div className="relative shrink-0">
          <div className="w-20 h-20 rounded-3xl overflow-hidden ring-4 ring-slate-50 group-hover:ring-cyan-50 transition-all">
            <img
              src={image || `https://i.pravatar.cc/150?u=${name}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              alt={name}
            />
          </div>
          <div className="absolute -bottom-1 -left-1 w-6 h-6 bg-emerald-500 border-4 border-white rounded-full shadow-sm" />
        </div>

        <div className="flex-1 pt-1">
          <h3 className="font-black text-lg text-[#0f2a44] leading-tight group-hover:text-cyan-600 transition-colors">
            {name}
          </h3>
          <p className="text-xs font-bold text-slate-400 mt-1 flex items-center gap-1">
            <Briefcase size={12} className="text-cyan-500" />
            {experience}
          </p>
          <Badge className="mt-3 bg-cyan-50 text-cyan-600 hover:bg-cyan-100 border-none font-bold px-3 py-1 rounded-lg text-[10px] uppercase">
            {specialty}
          </Badge>
        </div>
      </div>
      {/* 2. Metadata Section (Optional Location) */}
      {location && (
        <div className="flex items-center gap-2 mt-4 text-slate-500">
          <MapPin size={14} className="text-slate-300" />
          <span className="text-xs font-bold">{location}</span>
        </div>
      )}
      {/* 3. Unified Progress Section */}
      <div className="mt-6 space-y-3 bg-slate-50/50 p-4 rounded-2xl border border-dashed border-slate-200">
        <div className="flex justify-between items-center">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-wider">
            اكتمال الملف
          </p>
          <span className="text-xs font-black text-cyan-600 bg-white px-2 py-0.5 rounded-md shadow-sm">
            {progress}%
          </span>
        </div>
        <Progress
          value={progress}
          className="h-2 bg-white rounded-full overflow-hidden border border-slate-100"
        />
      </div>
      {/* 4. Modern Action Button */}

      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          if (onClick) onClick(); // 2. Call the passed function here
        }}
        className="mt-6 w-full bg-[#0f2a44] hover:bg-cyan-600 text-white py-3.5 rounded-[1.5rem] text-xs font-black flex items-center justify-center gap-2 transition-all"
      >
        <span>زيارة الملف الشخصي</span>
        <ChevronLeft size={16} />
      </button>
    </motion.div>
  );
}
