"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Image as ImageIcon, Heart } from "lucide-react";
import { useState, useEffect } from "react";
import { ActionButtons } from "@/components/dashboard/ActionButtons/ActionButtons";

interface GalleryItem {
  id: number;
  title: string;
  image: string;
  date: string;
  status: "pending" | "accepted" | "refused";
  likes: number;
}

interface GalleryViewProps {
  sortOrder: "newest" | "oldest";
  status?: "pending" | "accepted" | "refused";
  doctorId: string;
  style?: React.CSSProperties; 
}

export default function GalleryView({ sortOrder, style , status, doctorId }: GalleryViewProps) {
  const [mounted, setMounted] = useState(false);
  
  const MOCK_GALLERY: GalleryItem[] = [
    {
      id: 1,
      title: "صورة توضيحية لأهمية الفحص الدوري",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d",
      date: "2026-03-31",
      status: "pending",
      likes: 24
    },
    {
      id: 2,
      title: "نصائح للعناية بالبشرة",
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883",
      date: "2026-03-30",
      status: "pending",
      likes: 56
    },
    {
      id: 3,
      title: "معلومات عن التغذية الصحية",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
      date: "2026-03-25",
      status: "accepted",
      likes: 128
    }
  ];

  // Handle "All" filter logic
  const filtered = MOCK_GALLERY.filter(item => !status || item.status === status);
  const sorted = sortOrder === "newest" ? filtered : [...filtered].reverse();

  useEffect(() => {
    setMounted(true);
  }, []);

  // API Handlers with specific payloads
  const handleAccept = async (id: number) => {
    console.log(`Sending Accept API for Image ${id} for Doctor ${doctorId}`);
  };

  const handleRefuse = async (id: number) => {
    console.log(`Sending Refuse API for Image ${id}`);
  };

  if (!mounted) return null;

  return (
    <div className="space-y-6" style={style} >
      <AnimatePresence>
        {sorted.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sorted.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all"
              >
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    alt={item.title}
                  />
                  
                  {/* Status Badge Over Image */}
                  <div className="absolute top-4 right-4">
                    <div className={`
                      px-3 py-1 rounded-xl text-[10px] font-bold backdrop-blur-md text-white
                      ${item.status === "pending" ? "bg-amber-500/80" : 
                        item.status === "accepted" ? "bg-emerald-500/80" : "bg-rose-500/80"}
                    `}>
                      {item.status === "pending" ? "قيد المراجعة" : 
                       item.status === "accepted" ? "مقبول" : "مرفوض"}
                    </div>
                  </div>
                </div>

                {/* Content & Actions Under Image */}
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

                  {/* Integrated Centralized Buttons */}
                  <ActionButtons 
                    status={item.status}
                    onAccept={() => handleAccept(item.id)}
                    onRefuse={() => handleRefuse(item.id)}
                    variant="full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
            <ImageIcon size={48} className="mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500 font-bold">لا توجد وسائط متاحة حالياً</p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}