"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Image as ImageIcon, Heart } from "lucide-react";
import { useState, useEffect } from "react";
import { ActionButtons } from "@/components/dashboard/ActionButtons/ActionButtons";
import {
  fetchDoctorGallery,
  approveGallery,
  rejectGallery,
  GalleryItem,
} from "@/services/doctorMediaService";

interface GalleryViewProps {
  sortOrder: "newest" | "oldest";
  status: "pending" | "approved" | "refused" | "all"
  doctorId: string;
  style?: React.CSSProperties;
}

export default function GalleryView({
  sortOrder,
  style,
  status,
  doctorId,
}: GalleryViewProps) {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadGallery = async () => {
      console.log("🚀 Loading gallery for doctor", doctorId);
      setLoading(true);
      try {
        const data = await fetchDoctorGallery(doctorId, status);
        setGallery(data);
      } catch (err) {
        console.error("❌ Error fetching gallery:", err);
      } finally {
        setLoading(false);
      }
    };
    loadGallery();
  }, [doctorId, status]);

  const sortedGallery =
    sortOrder === "newest" ? gallery : [...gallery].reverse();

  const handleAccept = async () => {
    try {
      console.log("➡️ Approve gallery clicked for doctor:", doctorId);

      await approveGallery(doctorId);

      console.log("🔄 Refreshing gallery...");

      const refreshed = await fetchDoctorGallery(doctorId, status);
      setGallery(refreshed);
    } catch (error) {
      console.error("❌ Gallery approve failed:", error);
    }
  };

  const handleRefuse = async () => {
    try {
      console.log("➡️ Reject gallery clicked for doctor:", doctorId);

      await rejectGallery(doctorId);

      console.log("🔄 Refreshing gallery...");

      const refreshed = await fetchDoctorGallery(doctorId, status);
      setGallery(refreshed);
    } catch (error) {
      console.error("❌ Gallery reject failed:", error);
    }
  };

  const mapStatus = (status: string) => {
    if (status === "accepted") return "approved";
    if (status === "refused") return "rejected";
    return "pending";
  };

  if (loading) return <p className="text-center py-6">جارٍ التحميل...</p>;

  return (
    <div className="space-y-6" style={style}>
      <AnimatePresence>
        {sortedGallery.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedGallery.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    alt={item.title}
                  />
                  <div className="absolute top-4 right-4">
                    <div
                      className={`px-3 py-1 rounded-xl text-[10px] font-bold backdrop-blur-md text-white ${item.status === "pending" ? "bg-amber-500/80" : item.status === "approved" ? "bg-emerald-500/80" : "bg-rose-500/80"}`}
                    >
                      {item.status === "pending"
                        ? "قيد المراجعة"
                        : item.status === "approved"
                          ? "مقبول"
                          : "مرفوض"}
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-slate-800 text-sm line-clamp-1 mb-3">
                    {item.title}
                  </h3>

                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2 text-[11px] text-slate-400">
                      <Calendar size={12} />
                      <span>{item.date}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-rose-500 font-bold">
                      <Heart size={12} fill="currentColor" />
                      <span>{item.likes}</span>
                    </div>
                  </div>
                  <ActionButtons
                    status={ item.status}
                    onAccept={handleAccept}
                    onRefuse={handleRefuse}
                    variant="full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
            <ImageIcon size={48} className="mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500 font-bold">
              لا توجد وسائط متاحة حالياً
            </p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
