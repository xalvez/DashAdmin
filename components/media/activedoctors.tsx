"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { SearchInput } from "@/components/dashboard/SearchDoctor/SearchInput";
import { Doctor } from "@/app/dashboard/doctors/data"; // Import the unified interface

// Extend the base Doctor type to include sidebar-specific UI states
interface SidebarDoctor extends Doctor {
  count?: number;
  onlineStatus?: "online" | "busy" | "away";
}

interface Props {
  activeDoctors: Doctor[];
  selectedId: string;
  onSelectDoctor: (doctor: Doctor) => void; 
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
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  // Filter the list based on the search query against name or specialty
  const filteredDoctors = activeDoctors.filter((doc) =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!mounted) {
    return (
      <div className="space-y-3 p-2" dir="rtl">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="animate-pulse flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
            <div className="w-14 h-14 bg-slate-200 rounded-2xl"></div>
            <div className="flex-1 space-y-2">
              <div className="h-3 bg-slate-200 rounded w-24"></div>
              <div className="h-2 bg-slate-200 rounded w-16"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-[2.5rem] p-4 border border-slate-100 shadow-sm" dir="rtl">
      {/* Search Header */}
      <div className="mb-4">
        <SearchInput 
          value={searchQuery} 
          onChange={setSearchQuery} 
          placeholder="بحث في المتواجدين..." 
        />
      </div>

      {/* List Section */}
      <div className="space-y-3 overflow-y-auto custom-scrollbar pr-1 flex-1">
        <AnimatePresence mode="popLayout">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doc, index) => (
              <motion.div
                key={doc.id}
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.03 }}
                onClick={() => onSelectDoctor(doc)} // Pass full doctor data to parent
                className={`
                  relative group cursor-pointer p-4 rounded-2xl transition-all duration-300
                  ${selectedId === doc.id 
                    ? "bg-gradient-to-r from-cyan-50 to-blue-50/30 shadow-sm border border-cyan-100" 
                    : "hover:bg-slate-50 border border-transparent active:scale-[0.98]"
                  }
                `}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {/* Avatar Logic with Status Dot */}
                    <div className="relative shrink-0">
                      <div className={`w-14 h-14 rounded-2xl overflow-hidden ring-2 transition-all ${selectedId === doc.id ? 'ring-cyan-200 shadow-md' : 'ring-slate-50'}`}>
                        <img
                          src={doc.image || `https://i.pravatar.cc/150?u=${doc.id}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          alt={doc.name}
                        />
                      </div>
                      
                      {doc.onlineStatus && (
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${statusColors[doc.onlineStatus]} shadow-sm`} />
                      )}
                      
                      {doc.count && doc.count > 0 && (
                        <span className="absolute -right-2 -top-2 h-5 min-w-[20px] px-1.5 bg-rose-500 text-white text-[10px] font-black flex items-center justify-center rounded-full border-2 border-white shadow-md">
                          {doc.count}
                        </span>
                      )}
                    </div>

                    {/* Text Details */}
                    <div className="flex flex-col overflow-hidden">
                      <p className={`font-bold text-sm truncate ${selectedId === doc.id ? 'text-cyan-900' : 'text-slate-700'}`}>
                        {doc.name}
                      </p>
                      <span className="text-[10px] font-bold text-slate-400 mt-0.5 truncate">
                        {doc.specialty}
                      </span>
                    </div>
                  </div>

                  {/* Active Indicator Bar */}
                  {selectedId === doc.id && (
                    <motion.div 
                      layoutId="activeBar"
                      className="w-1 h-8 rounded-full bg-cyan-500 ml-1"
                    />
                  )}
                </div>
              </motion.div>
            ))
          ) : (
            /* Empty State */
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 text-center">
              <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Search size={20} className="text-slate-300" />
              </div>
              <p className="text-[11px] font-bold text-slate-400">لا يوجد أطباء متواجدين بهذا الاسم</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}