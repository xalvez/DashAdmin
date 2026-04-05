"use client";

import React, { useState } from "react";
import { SearchInput } from "@/components/dashboard/SearchDoctor/SearchInput";
import { useDoctors } from "@/hooks/useDoctors";
import DoctorActivityItem from "./DoctorActivityItem";
import { Doctor } from "@/types/doctor";

interface Props {
  selectedId: string;
  onSelectDoctor: (doctor: Doctor) => void;
}

export default function DoctorActivitySidebar({
  selectedId,
  onSelectDoctor,
}: Props) {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const limit = 10;

  // Fetch doctors from API
  const { doctors, loading } = useDoctors(page, limit);

  // Filter doctors by search
  const filtered = doctors.filter((doc: Doctor) =>
    `${doc.firstName} ${doc.lastName}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase()),
  );

  const loadMore = () => {
    console.log("Loading more doctors...");
    setPage((prev) => prev + 1);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-[2rem] p-4">
      {/* Search Input */}
      <SearchInput
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="بحث..."
      />

      {/* Doctor List */}
      <div className="space-y-3 mt-4">
        {filtered.length > 0 ? (
          filtered.map((doc) => (
            <DoctorActivityItem
              key={doc.doctorId}
              doctor={doc}
              selectedId={selectedId}
              onSelectDoctor={onSelectDoctor}
            />
          ))
        ) : (
          <p className="text-center text-slate-400 font-bold py-6">
            لا يوجد أطباء متاحين
          </p>
        )}

        {/* Load More Button */}
        {doctors.length >= limit && !loading && (
          <button
            onClick={loadMore}
            className="w-full mt-4 py-2 bg-slate-100 rounded-xl"
          >
            Load More
          </button>
        )}

        {loading && (
          <p className="text-center text-slate-500 font-bold py-2">
            جارٍ التحميل...
          </p>
        )}
      </div>
    </div>
  );
}
