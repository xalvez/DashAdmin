"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Filter, SlidersHorizontal } from "lucide-react";

// Components
import { DoctorCard } from "@/components/dashboard/doctorcards/DoctorCard";
import { DashboardFilters } from "@/components/dashboard/filters/DashboardFilters";
import { SearchInput } from "@/components/dashboard/SearchDoctor/SearchInput";
import { MOCK_DOCTORS, Doctor } from "./data";
import DoctorProfile from "@/components/DoctorProfile/DoctorProfile";

export default function DoctorsPage() {
  const [mounted, setMounted] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [status, setStatus] = useState("pending");
  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");  
  const [date, setDate] = useState<Date | undefined>(undefined);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredDoctors = useMemo(() => {
    return MOCK_DOCTORS.filter((doc) => {
      const matchesStatus = status === "all" || doc.status === status;
      const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDate = !date || new Date(doc.createdAt).toDateString() === date.toDateString();
      return matchesStatus && matchesSearch && matchesDate;
    }).sort((a, b) => {
      const timeA = new Date(a.createdAt).getTime();
      const timeB = new Date(b.createdAt).getTime();
      return sort === "newest" ? timeB - timeA : timeA - timeB;
    });
  }, [status, searchQuery, sort, date]);

  if (!mounted) return null;

  return (
    <div className="  overflow-hidden" dir="rtl">
      <AnimatePresence mode="wait">
        {selectedDoctor ? (
          <motion.div 
            key="profile"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full h-full z-50 overflow-y-auto"
          >
            <DoctorProfile
              doctor={selectedDoctor}
              onBack={() => setSelectedDoctor(null)}
            />
          </motion.div>
        ) : (
          <div className="flex flex-col h-full w-full">
            {/* STICKY HEADER & INTEGRATED FILTERS */}
            <header className="  backdrop-blur-xl border-b border-slate-100 sticky top-0 z-30 px-8 py-6">
              <div className="max-w-[1600px] mx-auto space-y-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#0f2a44] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-900/20">
                      <Users size={24} />
                    </div>
                    <div>
                      <h1 className="text-3xl font-black text-[#0f2a44]">الأطباء</h1>
                    </div>
                  </div>

                  <div className="w-full lg:w-[450px]">
                    <SearchInput 
                      value={searchQuery} 
                      onChange={setSearchQuery}
                      placeholder="بحث بالاسم أو التخصص..."
                    />
                  </div>
                </div>

                {/* TOOLBAR DESIGN */}
                <div className="flex flex-wrap items-center gap-4 p-2 rounded-[1.5rem] border border-slate-100">
                  <div className="flex-1">
                    <DashboardFilters
                      tabs={[
                        { id: "all", label: "الكل" },
                        { id: "pending", label: "قيد المراجعة" },
                        { id: "accepted", label: "المعتمدين" },
                        { id: "refused", label: "المرفوضين" },
                      ]}
                      activeStatus={status}
                      onStatusChange={setStatus}
                      onSortChange={setSort}
                      onDateChange={setDate}
                      selectedDate={date}
                    />
                  </div>
                </div>
              </div>
            </header>

            {/* SCROLLABLE GRID CONTAINER */}
            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-slate-50/30">
              <div className="max-w-[1600px] mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8"
                >
                  {filteredDoctors.map((doc) => (
                    <DoctorCard
                      key={doc.id}
                      {...doc}
                      onClick={() => setSelectedDoctor(doc)}
                    />
                  ))}
                </motion.div>

                {filteredDoctors.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-32 text-center">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                      <Filter size={24} className="text-slate-300" />
                    </div>
                    <h3 className="text-lg font-black text-[#0f2a44]">لا توجد نتائج تطابق بحثك</h3>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}