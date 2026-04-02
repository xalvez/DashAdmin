"use client";

import React, { useState } from "react";
import { LayoutGrid, Image as ImageIcon, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// 1. IMPORT COMPONENTS
import { DashboardFilters } from "@/components/dashboard/filters/DashboardFilters";
import DoctorActivitySidebar from "@/components/media/activedoctors";
import PostsView from "@/components/media/PostsView";
import GalleryView from "@/components/media/GalleryView";

// 2. IMPORT CENTRAL DATA
import { MOCK_DOCTORS, Doctor } from "@/app/dashboard/doctors/data";

// 3. DEFINE TYPES
type StatusFilter = "pending" | "accepted" | "refused" | "all";
type ViewType = "posts" | "gallery";

export default function AdminMediaDashboard() {
  // Use a string state for the ID to simplify filtering logic
  const [selectedDocId, setSelectedDocId] = useState<string>("pending");
  const [view, setView] = useState<ViewType>("posts");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("pending");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  // FIXED: Added date state to satisfy the "missing property" error in DashboardFilters
  const [dateFilter, setDateFilter] = useState<Date | undefined>(undefined);

  const mediaTabs = [
    { id: "all", label: "الكل" },
    { id: "pending", label: "قيد المراجعة" },
    { id: "accepted", label: "مقبول" },
    { id: "refused", label: "مرفوض" },
  ];

  // Logic to find name for the UI indicator
  const currentDoctorName =
    selectedDocId === "pending"
      ? mediaTabs.find((d) => d.id === statusFilter)?.label
      : MOCK_DOCTORS.find((d) => d.id === selectedDocId)?.name;

  return (
    <div className="min-h-screen bg-gray-50/50" dir="rtl">

      <div className="max-w-400 mx-auto">
        {/* HEADER */}
        <div className="mb-3">
          <h1 className="text-4xl font-black text-slate-900">إدارة المحتوى</h1>
          <p className="text-slate-500 font-bold mt-2">
            مراجعة المنشورات والوسائط المرفوعة من قبل الأطباء
          </p>
        </div>

        <div className="flex flex-col xl:flex-row-reverse gap-8 items-start">
          {/* SIDEBAR: Pass MOCK_DOCTORS and handle the object-to-id conversion */}
          <aside className="w-full xl:w-96 shrink-0 sticky top-10">
            <DoctorActivitySidebar
              activeDoctors={MOCK_DOCTORS}
              selectedId={selectedDocId}
              // FIX: This takes the Doctor object from sidebar and extracts the string ID
              onSelectDoctor={(doctor: Doctor) => setSelectedDocId(doctor.id)}
            />
          </aside>

          {/* MAIN CONTENT */}
          <div className="flex-1 min-w-0 w-full">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 mb-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
                <div className="flex bg-slate-50 p-1.5 rounded-2xl gap-2 w-full md:w-auto">
                  <button
                    onClick={() => setView("posts")}
                    className={`flex-1 md:flex-none px-8 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                      view === "posts"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-400"
                    }`}
                  >
                    <LayoutGrid size={18} /> المنشورات
                  </button>
                  <button
                    onClick={() => setView("gallery")}
                    className={`flex-1 md:flex-none px-8 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                      view === "gallery"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-400"
                    }`}
                  >
                    <ImageIcon size={18} /> المعرض
                  </button>
                </div>

                <div className="text-sm font-bold text-cyan-600 bg-cyan-50 px-5 py-2.5 rounded-xl border border-cyan-100">
                  عرض محتوى:{" "}
                  <span className="text-slate-900">{currentDoctorName}</span>
                </div>
              </div>

              {/* FILTERS: Passing all required props including selectedDate */}
              <DashboardFilters
                tabs={mediaTabs}
                activeStatus={statusFilter}
                onStatusChange={(val) => setStatusFilter(val as StatusFilter)}
                onSortChange={setSortOrder}
                onDateChange={setDateFilter}
                selectedDate={dateFilter}
              />
            </div>

            {/* DYNAMIC GRID */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${view}-${selectedDocId}-${statusFilter}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="min-h-100"
              >
                {view === "posts" ? (
                  <PostsView
                    sortOrder={sortOrder}
                    status={
                      statusFilter === "all" ? undefined : (statusFilter as any)
                    }
                    //Ensure a string is always passed, never undefined
                    doctorId={selectedDocId ?? "all"}
                  />
                ) : (
                  <GalleryView
                    sortOrder={sortOrder}
                    style={{ height: "500px" }} 
                    status={
                      statusFilter === "all" ? undefined : (statusFilter as any)
                    }
                    doctorId={selectedDocId ?? "all"}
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
