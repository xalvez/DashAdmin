"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Briefcase,
  ChevronLeft,
  ShieldCheck,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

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
      className="group relative bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col w-full   mx-auto"
      dir="rtl"
    >
      {/* 1. Header Section - Increased Padding & Avatar Size */}
      <div className="p-4 pb-0">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <div className="w-14 h-14 rounded-2xl overflow-hidden ring-4 ring-slate-50 group-hover:ring-cyan-50 transition-all shadow-sm">
              <img
                src={image || `https://i.pravatar.cc/150?u=${name}`}
                className="w-full h-full object-cover"
                alt={name}
              />
            </div>
            <div className="absolute -bottom-0.5 -left-0.5 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full shadow-sm" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <h3 className="font-black text-sm text-[#0f2a44] truncate group-hover:text-cyan-600 transition-colors">
                {name}
              </h3>
              <ShieldCheck size={12} className="text-cyan-500 shrink-0" />
            </div>
            <p className="text-[10px] font-black text-cyan-600 uppercase tracking-wide mt-0.5">
              {specialty}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Info Bar - Balanced Spacing */}
      <div className="px-4 pt-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <Briefcase size={12} className="text-slate-300" />
            <span className="text-[10px] font-bold text-slate-400">{experience}</span>
          </div>
          {location && (
            <div className="flex items-center gap-1.5 border-r border-slate-100 pr-3">
              <MapPin size={12} className="text-slate-300" />
              <span className="text-[10px] font-bold text-slate-400 truncate max-w-20">{location}</span>
            </div>
          )}
        </div>
        <span className="text-[10px] font-black text-cyan-700 bg-cyan-50/50 px-2 py-0.5 rounded-lg">
          {progress}%
        </span>
      </div>

      {/* 3. Progress Bar Section */}
      <div className="px-4 mt-3">
        <div className="bg-slate-50/50 p-2 rounded-full px-3 border border-slate-100/50">
          <Progress value={progress} className="h-1 bg-white rounded-full" />
        </div>
      </div>

      {/* 4. Action Button - Larger Padding for Better Interaction */}
      <div className="p-4 mt-2">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            if (onClick) onClick();
          }}
          className="w-full bg-[#0f2a44] hover:bg-cyan-600 text-white py-3 rounded-xl text-[10px] font-black flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer shadow-md shadow-slate-100"
        >
          <span>زيارة الملف الشخصي</span>
          <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}