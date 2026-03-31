"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  count: number;
  image?: string;
  status?: "online" | "busy" | "away";
}

interface Props {
  activeDoctors: Doctor[];
  selectedId: string;
  onSelectDoctor: (id: string) => void;
}

const statusColors = {
  online: "bg-emerald-500",
  busy: "bg-rose-500",
  away: "bg-amber-500",
};

export default function DoctorActivitySidebar({ 
  activeDoctors, 
  selectedId, 
  onSelectDoctor 
}: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="space-y-3">
        {activeDoctors.map((doc) => (
          <div key={doc.id} className="animate-pulse">
            <div className="flex items-center gap-4 p-4">
              <div className="w-14 h-14 bg-slate-200 rounded-2xl"></div>
              <div className="flex-1">
                <div className="h-4 bg-slate-200 rounded w-32 mb-2"></div>
                <div className="h-3 bg-slate-200 rounded w-24"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {activeDoctors.map((doc, index) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
            onClick={() => onSelectDoctor(doc.id)}
            className={`
              relative group cursor-pointer
              rounded-2xl transition-all duration-300
              ${selectedId === doc.id 
                ? "bg-gradient-to-r from-cyan-50 to-blue-50/50 shadow-lg shadow-cyan-500/10" 
                : "hover:bg-gray-50/80 active:scale-[0.98]"
              }
            `}
          >
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                {/* Avatar with status indicator */}
                <div className="relative">
                  <div className={`
                    relative w-14 h-14 rounded-2xl overflow-hidden
                    ${selectedId === doc.id 
                      ? "ring-2 ring-cyan-400 ring-offset-2 ring-offset-white" 
                      : ""
                    }
                  `}>
                    <img
                      src={doc.image || `https://i.pravatar.cc/150?u=${doc.id}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      alt={doc.name}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  
                  {/* Online status indicator */}
                  {doc.status && (
                    <div className={`
                      absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 
                      rounded-full border-2 border-white
                      ${statusColors[doc.status]}
                      shadow-sm
                    `} />
                  )}
                  
                  {/* Notification badge */}
                  {doc.count > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -right-2 -top-2 min-w-5.5 h-5.5 px-1.5 
                               bg-gradient-to-r from-cyan-500 to-blue-500 
                               text-white text-[10px] font-black 
                               flex items-center justify-center 
                               rounded-full border-2 border-white shadow-lg"
                    >
                      {doc.count > 99 ? "99+" : doc.count}
                    </motion.span>
                  )}
                </div>

                {/* Doctor info */}
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <p className={`
                      font-bold text-[15px] tracking-tight transition-colors duration-300
                      ${selectedId === doc.id 
                        ? "text-slate-900" 
                        : "text-slate-700 group-hover:text-slate-900"
                      }
                    `}>
                      {doc.name}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`
                      text-[11px] font-semibold px-2 py-0.5 rounded-full
                      ${selectedId === doc.id 
                        ? "bg-cyan-100 text-cyan-700" 
                        : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"
                      }
                      transition-colors duration-200
                    `}>
                      {doc.specialty}
                    </span>
                  </div>
                </div>
              </div>

              {/* Active indicator */}
              <motion.div
                animate={{
                  scale: selectedId === doc.id ? [1, 1.2, 1] : 1,
                }}
                transition={{ duration: 0.3 }}
                className={`
                  w-1.5 h-12 rounded-full transition-all duration-300
                  ${selectedId === doc.id 
                    ? "bg-gradient-to-b from-cyan-400 to-cyan-600 shadow-sm" 
                    : "bg-gray-200 group-hover:bg-gray-300"
                  }
                `}
              />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {activeDoctors.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-12 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-3">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <p className="text-sm text-gray-500 font-medium">لا يوجد أطباء نشطاء</p>
          <p className="text-xs text-gray-400 mt-1">سيظهر الأطباء هنا عند توفرهم</p>
        </motion.div>
      )}
    </div>
  );
}