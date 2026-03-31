"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check, X, Clock, Image as ImageIcon, Calendar, Eye } from "lucide-react";
import { useState, useEffect } from "react";

interface Post {
  id: number;
  content: string;
  date: string;
  status: string;
  image?: string;
}

interface PostsViewProps {
  sortOrder: "newest" | "oldest";
  status: "pending" | "accepted" | "refused";
}

export default function PostsView({ sortOrder, status }: PostsViewProps) {
  const [mounted, setMounted] = useState(false);
  
  const MOCK_POSTS: Post[] = [
    { 
      id: 1, 
      content: "أهمية الفحص الدوري للكشف المبكر عن أمراض القلب. يعتبر الفحص المنتظم أحد أهم الوسائل للوقاية من المخاطر الصحية.", 
      date: "2026-03-31", 
      status: "pending" 
    },
    { 
      id: 2, 
      content: "نصائح للحفاظ على صحة الطفل خلال فصل الشتاء: التغذية السليمة، التدفئة المناسبة، والابتعاد عن الأماكن المزدحمة.", 
      date: "2026-03-30", 
      image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400", 
      status: "pending" 
    },
    { 
      id: 3, 
      content: "تمت الموافقة على هذا المنشور الطبي بعد مراجعة المحتوى والتأكد من دقة المعلومات العلمية.", 
      date: "2026-03-25", 
      status: "accepted" 
    },
    { 
      id: 4, 
      content: "هذا المنشور مرفوض بسبب محتوى مكرر وعدم توافق المعلومات مع المصادر الطبية الموثوقة.", 
      date: "2026-03-20", 
      status: "refused" 
    },
  ];

  const filtered = MOCK_POSTS.filter(p => p.status === status);
  const sorted = sortOrder === "newest" ? filtered : [...filtered].reverse();

  const statusColors = {
    pending: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
    accepted: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
    refused: { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200" }
  };

  const currentColors = statusColors[status];

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="space-y-4 sm:space-y-6">
        {sorted.map((post) => (
          <div key={post.id} className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border border-gray-100">
            <div className="p-4 sm:p-6 lg:p-8">
              <div className="animate-pulse">
                <div className="h-8 bg-slate-200 rounded w-1/3 mb-4"></div>
                <div className="h-20 bg-slate-200 rounded mb-4"></div>
                <div className="h-40 bg-slate-200 rounded"></div>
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
          sorted.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="p-4 sm:p-6 lg:p-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div className="flex gap-2 order-2 sm:order-1">
                    {status === "pending" && (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 sm:flex-none bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-2 px-4 sm:px-6 rounded-xl text-xs sm:text-sm font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                        >
                          <Check size={16} />
                          <span>قبول</span>
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 sm:flex-none bg-gradient-to-r from-rose-500 to-pink-500 text-white py-2 px-4 sm:px-6 rounded-xl text-xs sm:text-sm font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                        >
                          <X size={16} />
                          <span>رفض</span>
                        </motion.button>
                      </>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3 order-1 sm:order-2">
                    <div className={`flex items-center gap-2 text-[11px] sm:text-xs font-bold px-3 py-1.5 rounded-lg ${currentColors.bg} ${currentColors.text}`}>
                      <Calendar size={12} />
                      <span>{new Date(post.date).toLocaleDateString('ar-SA')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                      <Clock size={12} className="text-cyan-500" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="mb-4">
                  <p className="text-slate-700 leading-relaxed text-sm sm:text-base font-medium">
                    {post.content}
                  </p>
                </div>

                {/* Image */}
                {post.image && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="relative w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden shadow-md mt-4"
                  >
                    <img
                      src={post.image}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      alt="Post"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Eye className="text-white" size={24} />
                    </div>
                  </motion.div>
                )}

                {/* Footer Stats - Removed random number to prevent hydration mismatch */}
                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-50">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <ImageIcon size={12} />
                    <span>{post.image ? "مع صورة" : "بدون صورة"}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock size={12} />
                    <span>تاريخ النشر: {post.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 sm:py-24"
          >
            <div className="w-20 h-20 mx-auto bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
              <ImageIcon size={32} className="text-slate-300" />
            </div>
            <p className="text-slate-400 font-bold text-sm sm:text-base">لا يوجد منشورات في هذا القسم</p>
            <p className="text-slate-300 text-xs sm:text-sm mt-2">سيتم عرض المنشورات هنا عند إضافتها</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}