"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Clock, Image as ImageIcon, Calendar, Eye } from "lucide-react";
import { useState, useEffect } from "react";
// Ensure this path matches your file structure
import { ActionButtons } from "@/components/dashboard/ActionButtons/ActionButtons";

interface Post {
  id: number;
  content: string;
  date: string;
  status: string;
  image?: string;
}

interface PostsViewProps {
  sortOrder: "newest" | "oldest";
  status?: "pending" | "accepted" | "refused";
  doctorId: string;
}

export default function PostsView({
  sortOrder,
  status,
  doctorId,
}: PostsViewProps) {
  const [mounted, setMounted] = useState(false);

  const MOCK_POSTS: Post[] = [
    {
      id: 1,
      content: "أهمية الفحص الدوري للكشف المبكر عن أمراض القلب.",
      date: "2026-03-31",
      status: "pending",
    },
    {
      id: 2,
      content: "نصائح للحفاظ على صحة الطفل خلال فصل الشتاء.",
      date: "2026-03-30",
      image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400",
      status: "pending",
    },
    {
      id: 3,
      content: "تمت الموافقة على هذا المنشور الطبي.",
      date: "2026-03-25",
      status: "accepted",
    },
    {
      id: 4,
      content: "هذا المنشور مرفوض بسبب محتوى مكرر.",
      date: "2026-03-20",
      status: "refused",
    },
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  const filtered = MOCK_POSTS.filter((p) => !status || p.status === status);
  const sorted = sortOrder === "newest" ? filtered : [...filtered].reverse();

  const statusColors: any = {
    pending: { bg: "bg-amber-50", text: "text-amber-700" },
    accepted: { bg: "bg-emerald-50", text: "text-emerald-700" },
    refused: { bg: "bg-rose-50", text: "text-rose-700" },
  };

  if (!mounted) return null;

  return (
    <div className="space-y-6">
      <AnimatePresence mode="popLayout">
        {sorted.length > 0 ? (
          sorted.map((post, index) => (
            <motion.div
              key={post.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.05 }}
              className="group bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all"
            >
              <div className="p-6 lg:p-8">
                {/* Header: Actions and Date */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  {/* Increase the width of the container to allow for a 'Medium' button feel */}
                  <div className="order-2 sm:order-1 w-full sm:w-72">
                    <ActionButtons
                      status={post.status as any}
                      // Pass a 'size' prop to control internal padding
                      size="md"
                      onAccept={() =>
                        console.log(
                          "Accepted post",
                          post.id,
                          "for doc",
                          doctorId,
                        )
                      }
                      onRefuse={() => console.log("Refused post", post.id)}
                    />
                  </div>

                  <div className="flex items-center gap-3 order-1 sm:order-2">
                    <div
                      className={`flex items-center gap-2 text-[10px] font-black px-3 py-1.5 rounded-xl ${statusColors[post.status]?.bg || "bg-slate-50"} ${statusColors[post.status]?.text || "text-slate-500"}`}
                    >
                      <Calendar size={12} />
                      <span>
                        {new Date(post.date).toLocaleDateString("ar-SA")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <p className="text-slate-700 leading-relaxed font-medium mb-4">
                  {post.content}
                </p>

                {/* Image */}
                {post.image && (
                  <div className="relative aspect-video rounded-2xl overflow-hidden mb-4">
                    <img
                      src={post.image}
                      className="w-full h-full object-cover"
                      alt="Post"
                    />
                  </div>
                )}

                {/* Footer Metadata */}
                <div className="flex items-center gap-4 pt-4 border-t border-slate-50">
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase">
                    <Clock size={12} className="text-cyan-500" />
                    <span>تاريخ النشر: {post.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase">
                    <ImageIcon size={12} />
                    <span>{post.image ? "مدعم بصورة" : "نص فقط"}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="py-20 text-center bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
            <p className="text-slate-500 font-bold">
              لا توجد منشورات متوفرة حالياً
            </p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
