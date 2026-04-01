"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DoctorCard } from "@/components/dashboard/doctorcards/DoctorCard";
import { DashboardFilters } from "@/components/dashboard/filters/DashboardFilters";
import { SearchInput } from "@/components/dashboard/SearchDoctor/SearchInput";
import { MOCK_DOCTORS, Doctor } from "./data";
import DoctorProfile from "@/components/DoctorProfile/DoctorProfile";
import UserGrid from "@/components/mainpage/UserGrid";

export default function DoctorsPage() {
  const [mounted, setMounted] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [status, setStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest">("newest"); // Missing state
  const [date, setDate] = useState<Date | undefined>(undefined); // Missing state

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredDoctors = useMemo(() => {
    return MOCK_DOCTORS.filter((doc) => {
      const matchesStatus = status === "all" || doc.status === status;
      const matchesSearch = doc.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesDate =
        !date || new Date(doc.createdAt).toDateString() === date.toDateString();
      return matchesStatus && matchesSearch && matchesDate;
    }).sort((a, b) => {
      const timeA = new Date(a.createdAt).getTime();
      const timeB = new Date(b.createdAt).getTime();
      return sort === "newest" ? timeB - timeA : timeA - timeB;
    });
  }, [status, searchQuery, sort, date]);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 lg:p-8" dir="rtl">
      <AnimatePresence mode="wait">
        {selectedDoctor ? (
          <DoctorProfile
            key="profile"
            doctor={selectedDoctor}
            onBack={() => setSelectedDoctor(null)}
          />
        ) : (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
              <h1 className="text-4xl font-black text-[#0f2a44]">الأطباء</h1>
              <div className="w-full md:w-96">
                <SearchInput value={searchQuery} onChange={setSearchQuery} />
              </div>
            </div>

            {/* FIXED: All required props are now provided */}
            <DashboardFilters
              tabs={[
                { id: "all", label: "الكل" },
                { id: "pending", label: "قيد الانتظار" },
                { id: "accepted", label: "مقبولين" },
                { id: "refused", label: "مرفوضين" },
              ]}
              activeStatus={status}
              onStatusChange={setStatus}
              onSortChange={setSort} // Added missing prop
              onDateChange={setDate} // Added missing prop
              selectedDate={date} // Added missing prop
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
              {filteredDoctors.map((doc) => (
                <DoctorCard
                  key={doc.id}
                  {...doc} // This passes name, location, specialty, etc.
                  onClick={() => setSelectedDoctor(doc)} // This updates the state to show the profile
                />
              ))}
            </div>

            {/* REMOVE the duplicate UserGrid below to avoid double lists */}
            {/* <div className="mt-10">
      <UserGrid onDoctorClick={(doctor) => setSelectedDoctor(doctor)} />
    </div> */}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
