"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Eye, Heart, Share2, Image as ImageIcon } from "lucide-react";
import { useState, useEffect } from "react";

interface GalleryItem {
  id: number;
  title: string;
  image: string;
  date: string;
  status: string;
  likes: number;
}

interface GalleryViewProps {
  sortOrder: "newest" | "oldest";
  status: "pending" | "accepted" | "refused";
}

export default function GalleryView({ sortOrder, status }: GalleryViewProps) {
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
    },
    {
      id: 4,
      title: "تمارين رياضية للحفاظ على اللياقة",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
      date: "2026-03-20",
      status: "refused",
      likes: 12
    },
  ];

  const filtered = MOCK_GALLERY.filter(item => item.status === status);
  const sorted = sortOrder === "newest" ? filtered : [...filtered].reverse();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {sorted.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <div className="animate-pulse">
              <div className="aspect-square bg-slate-200"></div>
              <div className="p-4">
                <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-slate-200 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <AnimatePresence>
        {sorted.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {sorted.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    alt={item.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Hover Actions */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex gap-2">
                        <button className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white hover:bg-white/30 transition-all">
                          <Heart size={18} />
                        </button>
                        <button className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white hover:bg-white/30 transition-all">
                          <Share2 size={18} />
                        </button>
                      </div>
                      <button className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-lg text-white text-xs font-bold hover:bg-white/30 transition-all">
                        عرض التفاصيل
                      </button>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="absolute top-3 right-3">
                    <div className={`
                      px-2 py-1 rounded-lg text-[10px] font-bold backdrop-blur-md
                      ${status === "pending" ? "bg-amber-500/90 text-white" : 
                        status === "accepted" ? "bg-emerald-500/90 text-white" : 
                        "bg-rose-500/90 text-white"}
                    `}>
                      {status === "pending" ? "قيد المراجعة" : 
                       status === "accepted" ? "مقبول" : "مرفوض"}
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-bold text-sm sm:text-base text-slate-800 line-clamp-2 mb-2">
                    {item.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[11px] text-slate-400">
                      <Calendar size={12} />
                      <span>{item.date}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-rose-500">
                      <Heart size={12} fill="currentColor" />
                      <span>{item.likes}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 sm:py-24"
          >
            <div className="w-20 h-20 mx-auto bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
              <ImageIcon size={32} className="text-slate-300" />
            </div>
            <p className="text-slate-400 font-bold text-sm sm:text-base">لا توجد صور في هذا القسم</p>
            <p className="text-slate-300 text-xs sm:text-sm mt-2">سيتم عرض الصور هنا عند إضافتها</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}