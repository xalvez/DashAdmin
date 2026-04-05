"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Image as ImageIcon, Heart } from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { ActionButtons } from "@/components/dashboard/ActionButtons/ActionButtons";
import {
  fetchDoctorGallery,
  approveGallery,
  rejectGallery,
} from "@/services/doctorMediaService";

export interface GalleryItem {
  imageId: string;
  url: string | null; // can be null
  fileName: string;
  bucket: string;
  uploadedAt: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  _id: string;
}

interface GalleryViewProps {
  sortOrder: "newest" | "oldest";
  doctorId: string;
  style?: React.CSSProperties;
  status?: "pending" | "approved" | "rejected" | "all";
}

export default function GalleryView({
  sortOrder,
  style,
  doctorId,
  status = "all",
}: GalleryViewProps) {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const IMAGE_BASE_URL = "http://192.168.1.132:9000";

  // URL of placeholder if the gallery image is null
  const PLACEHOLDER_URL = "https://via.placeholder.com/400x400?text=No+Image";

  // Load gallery from DB
  useEffect(() => {
    const loadGallery = async () => {
      setLoading(true);
      try {
        const data = await fetchDoctorGallery(doctorId);
        setGallery(data.gallery.data);
      } catch (err) {
        console.error("❌ Error fetching gallery:", err);
      } finally {
        setLoading(false);
      }
    };
    loadGallery();
  }, [doctorId]);

  // Sort gallery
  const sortedGallery = useMemo(
    () => (sortOrder === "newest" ? gallery : [...gallery].reverse()),
    [gallery, sortOrder],
  );

  // Classify images by status
  const classifiedGallery = useMemo(() => {
    const classified: Record<string, GalleryItem[]> = {
      pending: [],
      approved: [],
      rejected: [],
    };
    sortedGallery.forEach((item) => {
      if (item.status === "PENDING") classified.pending.push(item);
      else if (item.status === "APPROVED") classified.approved.push(item);
      else if (item.status === "REJECTED") classified.rejected.push(item);
    });
    return classified;
  }, [sortedGallery]);

  // Approve / Reject handlers
  const handleApproveImage = async (doctorId: string, imageId: string) => {
    try {
      await approveGallery(doctorId, imageId);
      setGallery((prev) =>
        prev.map((item) =>
          item.imageId === imageId ? { ...item, status: "APPROVED" } : item,
        ),
      );
    } catch (err) {
      console.error("❌ Approve failed:", err);
    }
  };

  const handleRefuse = async (doctorId: string, imageId: string) => {
    try {
      await rejectGallery(doctorId, imageId);
      setGallery((prev) =>
        prev.map((item) =>
          item.imageId === imageId ? { ...item, status: "REJECTED" } : item,
        ),
      );
    } catch (err) {
      console.error("❌ Reject failed:", err);
    }
  };

  // Helpers
  const getStatusColor = (status: string) =>
    status === "pending"
      ? "bg-amber-500/80"
      : status === "approved"
        ? "bg-emerald-500/80"
        : "bg-rose-500/80";

  const getStatusLabel = (status: string) =>
    status === "pending"
      ? "قيد المراجعة"
      : status === "approved"
        ? "مقبول"
        : "مرفوض";

  // Replace localhost or fallback to placeholder
  const getImageUrl = (url: string | null) => {
    if (!url) return PLACEHOLDER_URL;
    return url.replace("http://localhost:9000", IMAGE_BASE_URL);
  };

  const renderGallerySection = (
    title: string,
    items: GalleryItem[],
    sectionStatus: "pending" | "approved" | "rejected",
  ) => {
    if (status !== "all" && status !== sectionStatus) return null;
    if (!items.length) return null;

    return (
      <div className="space-y-4">
        <h2 className="font-bold text-slate-700 text-lg">{title}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {items.map((item, index) => (
              <motion.div
                key={item.imageId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={getImageUrl(item.url)}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    alt={item.fileName || "Doctor Media"}
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-xl text-[10px] font-bold backdrop-blur-md text-white">
                    <span className={getStatusColor(sectionStatus)}>
                      {getStatusLabel(sectionStatus)}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-5 text-[11px] text-slate-400">
                    <div className="flex items-center gap-2">
                      <Calendar size={12} />
                      <span>
                        {new Date(item.uploadedAt).toLocaleDateString("ar-SA", {
                          hour12: false,
                        })}
                      </span>
                    </div>
                  </div>

                  <ActionButtons
                    status={sectionStatus}
                    onAccept={() => handleApproveImage(doctorId, item.imageId)}
                    onRefuse={() => handleRefuse(doctorId, item.imageId)}
                    variant="full"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    );
  };

  if (loading) return <p className="text-center py-6">جارٍ التحميل...</p>;

  return (
    <div className="space-y-10" style={style}>
      {renderGallerySection(
        "قيد المراجعة",
        classifiedGallery.pending,
        "pending",
      )}
      {renderGallerySection(
        "الوسائط المقبولة",
        classifiedGallery.approved,
        "approved",
      )}
      {renderGallerySection(
        "الوسائط المرفوضة",
        classifiedGallery.rejected,
        "rejected",
      )}

      {!gallery.length && (
        <div className="text-center py-20 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
          <ImageIcon size={48} className="mx-auto text-slate-300 mb-4" />
          <p className="text-slate-500 font-bold">لا توجد وسائط متاحة حالياً</p>
        </div>
      )}
    </div>
  );
}
