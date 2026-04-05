"use client";

import { useEffect, useState } from "react";
import { fetchDoctors } from "@/services/doctorService";
import { Doctor } from "@/types/doctor";

export function useDoctors(page: number, limit: number) {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadDoctors();
  }, [page]);

  const loadDoctors = async () => {
    try {
      setLoading(true);

      console.log("🚀 Loading doctors...");

      const res = await fetchDoctors(page, limit);

      console.log("📥 Doctors received:", res);

      // append new page safely
      setDoctors((prev) => {
        const newDoctors = res.filter(
          (d: Doctor) => !prev.some((p) => p.doctorId === d.doctorId)
        );
        return [...prev, ...newDoctors];
      });

    } catch (err) {
      console.error("❌ Doctor fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  return { doctors, loading };
}