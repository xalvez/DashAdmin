"use client";

import React, { useState, useEffect } from "react";
import { SearchInput } from "@/components/dashboard/SearchDoctor/SearchInput";
import { useDoctors } from "@/hooks/useDoctors";
import DoctorActivityItem from "./DoctorActivityItem";
import { Doctor } from "@/types/doctor";
import placeholderfemale from "@/assets/images/placeholderfemale.jpg";
import placeholdermale from "@/assets/images/placeholdermale.jpg";

interface Props {
  selectedId: string;
  onSelectDoctor: (doctor: Doctor) => void;
}

const IMAGE_BASE_URL = "http://192.168.1.132:9000";

export default function DoctorActivitySidebar({
  selectedId,
  onSelectDoctor,
}: Props) {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const limit = 10;

  const { doctors, loading } = useDoctors(page, limit);

  useEffect(() => {
    if (doctors.length > 0 && selectedId === "") {
      onSelectDoctor(doctors[0]);
    }
  }, [doctors]);

  // Helper to get doctor image
  const getDoctorImage = (doctor: Doctor): string => {
    if (!doctor.image) {
      return doctor.gender === "female"
        ? placeholderfemale.src
        : placeholdermale.src;
    }

    return doctor.image.replace("http://localhost:9000", IMAGE_BASE_URL);
  };

  // Filter doctors by search
  const filtered = doctors.filter((doc: Doctor) =>
    `${doc.firstName} ${doc.lastName}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase()),
  );

  const loadMore = () => {
    setPage((prev) => prev + 1);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-[2rem] p-4">
      {/* Search */}
      <SearchInput
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="بحث..."
      />

      {/* Scrollable Doctor List */}
      <div className="space-y-3 mt-4 flex-1 overflow-y-auto pr-2">
        {filtered.length > 0 ? (
          filtered.map((doc) => (
            <DoctorActivityItem
              key={doc.doctorId}
              doctor={{
                ...doc,
                image: getDoctorImage(doc),
              }}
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
            className="w-full mt-4 py-2 bg-slate-100 rounded-xl hover:bg-slate-200 transition"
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
