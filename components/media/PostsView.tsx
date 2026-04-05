"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Clock, Image as ImageIcon, Calendar } from "lucide-react";
import { useState, useEffect } from "react";
import { ActionButtons } from "@/components/dashboard/ActionButtons/ActionButtons";
import {
  fetchDoctorPosts,
  approvePost,
  rejectPost,
  Post,
} from "@/services/doctorMediaService";

interface PostsViewProps {
  sortOrder: "newest" | "oldest";
  status?: "pending" | "approved" | "refused";
  doctorId: string;
}

export default function PostsView({
  sortOrder,
  status,
  doctorId,
}: PostsViewProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      console.log("🚀 Loading posts for doctor", doctorId);
      setLoading(true);
      try {
        const data = await fetchDoctorPosts(doctorId, status);
        setPosts(data);
      } catch (err) {
        console.error("❌ Error fetching posts:", err);
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, [doctorId, status]);

  const sortedPosts = sortOrder === "newest" ? posts : [...posts].reverse();

  const statusColors: Record<string, { bg: string; text: string }> = {
    pending: { bg: "bg-amber-50", text: "text-amber-700" },
    approved: { bg: "bg-emerald-50", text: "text-emerald-700" },
    refused: { bg: "bg-rose-50", text: "text-rose-700" },
  };

  const handleApprove = async (postId: number) => {
    try {
      console.log("➡️ Approve clicked for post:", postId);

      await approvePost(postId);

      console.log("🔄 Refreshing posts...");

      const refreshed = await fetchDoctorPosts(doctorId, status);
      setPosts(refreshed);
    } catch (error) {
      console.error("❌ Approve failed:", error);
    }
  };

  const handleReject = async (postId: number) => {
    try {
      console.log("➡️ Reject clicked for post:", postId);

      await rejectPost(postId);

      console.log("🔄 Refreshing posts...");

      const refreshed = await fetchDoctorPosts(doctorId, status);
      setPosts(refreshed);
    } catch (error) {
      console.error("❌ Reject failed:", error);
    }
  };

  if (loading) return <p className="text-center py-6">جارٍ التحميل...</p>;

  return (
    <div className="space-y-6">
      <AnimatePresence mode="popLayout">
        {sortedPosts.length > 0 ? (
          sortedPosts.map((post, index) => (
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
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div className="order-2 sm:order-1 w-full sm:w-72">
                    <ActionButtons
                      status={post.status as any}
                      size="md"
                      onAccept={() => handleApprove(post.id)}
                      onRefuse={() => handleReject(post.id)}
                    />
                  </div>

                  <div className="flex items-center gap-3 order-1 sm:order-2">
                    <div
                      className={`flex items-center gap-2 text-[10px] font-black px-3 py-1.5 rounded-xl ${statusColors[post.status]?.bg} ${statusColors[post.status]?.text}`}
                    >
                      <Calendar size={12} />
                      <span>
                        {new Date(post.date).toLocaleDateString("ar-SA")}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-slate-700 leading-relaxed font-medium mb-4">
                  {post.content}
                </p>

                {post.image && (
                  <div className="relative aspect-video rounded-2xl overflow-hidden mb-4">
                    <img
                      src={post.image}
                      className="w-full h-full object-cover"
                      alt="Post"
                    />
                  </div>
                )}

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
