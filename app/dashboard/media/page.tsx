"use client";

import React, { useState } from "react";
import { LayoutGrid, Image as ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { DashboardFilters } from "@/components/dashboard/filters/DashboardFilters";
import DoctorActivitySidebar from "@/components/media/activedoctors";
import PostsView from "@/components/media/PostsView";
import GalleryView from "@/components/media/GalleryView";
import { Doctor } from "@/types/doctor";

type StatusFilter = "pending" | "approved" | "rejected" | "all";
type ViewType = "posts" | "gallery";

export default function AdminMediaDashboard() {
  const [selectedDocId, setSelectedDocId] = useState<string>("");
  const [selectedDoctorName, setSelectedDoctorName] = useState<string>("");

  const [view, setView] = useState<ViewType>("posts");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("pending");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [dateFilter, setDateFilter] = useState<Date | undefined>(undefined);

  const mediaTabs = [
    { id: "all", label: "الكل" },
    { id: "pending", label: "قيد المراجعة" },
    { id: "approved", label: "مقبول" },
    { id: "rejected", label: "مرفوض" },
  ];

  const handleDoctorSelect = (doctor: Doctor) => {
    console.log("👨‍⚕️ Selected doctor:", doctor);

    setSelectedDocId(doctor.doctorId);
    setSelectedDoctorName(doctor.firstName);
  };

  return (
    <div className="min-h-screen bg-gray-50/50" dir="rtl">
      <div className="max-w-450 mx-auto px-6">
        {/* HEADER */}
        <div className="mb-4">
          <h1 className="text-4xl font-black text-slate-900">إدارة المحتوى</h1>
          <p className="text-slate-500 font-bold mt-2">
            مراجعة المنشورات والوسائط المرفوعة من قبل الأطباء
          </p>
        </div>

        <div className="flex flex-col xl:flex-row-reverse gap-8 items-start">
          {/* SIDEBAR */}
          <aside className="w-full xl:w-96 shrink-0 sticky top-10">
            <DoctorActivitySidebar
              selectedId={selectedDocId}
              onSelectDoctor={handleDoctorSelect}
            />
          </aside>

          {/* MAIN CONTENT */}
          <div className="flex-1 min-w-0 w-full">
            {/* FILTER SECTION */}
            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 mb-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
                {/* VIEW SWITCH */}
                <div className="flex bg-slate-50 p-1.5 rounded-2xl gap-2 w-full md:w-auto">
                  <button
                    onClick={() => setView("posts")}
                    className={`flex-1 md:flex-none px-8 py-2.5 cursor-pointer rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                      view === "posts"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-400"
                    }`}
                  >
                    <LayoutGrid size={18} />
                    المنشورات
                  </button>

                  <button
                    onClick={() => setView("gallery")}
                    className={`flex-1 md:flex-none px-8 py-2.5 cursor-pointer rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                      view === "gallery"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-400"
                    }`}
                  >
                    <ImageIcon size={18} />
                    المعرض
                  </button>
                </div>

                {/* CURRENT DOCTOR */}
                <div className="text-sm font-bold text-cyan-600 bg-cyan-50 px-5 py-2.5 rounded-xl border border-cyan-100">
                  عرض محتوى:
                  <span className="text-slate-900 mr-2">
                    {selectedDoctorName}
                  </span>
                </div>
              </div>

              {/* FILTERS */}
              <DashboardFilters
                tabs={mediaTabs}
                activeStatus={statusFilter}
                onStatusChange={(val) => setStatusFilter(val as StatusFilter)}
                onSortChange={setSortOrder}
                onDateChange={setDateFilter}
                selectedDate={dateFilter}
              />
            </div>

            {/* CONTENT */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${view}-${selectedDocId}-${statusFilter}-${sortOrder}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
                className="min-h-100"
              >
                {view === "posts" ? (
                  <PostsView
                    sortOrder={sortOrder}
                    status={statusFilter === "all" ? undefined : statusFilter}
                    doctorId={selectedDocId}
                    doctorName={selectedDoctorName}
                  />
                ) : (
                  <GalleryView
                    sortOrder={sortOrder}
                    status={statusFilter === "all" ? undefined : statusFilter}
                    doctorId={selectedDocId}
                    style={{ minHeight: "400px" }}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
