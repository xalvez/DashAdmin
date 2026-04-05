"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  FileText,
  Calendar as CalendarIcon,
  Loader2,
  CheckCircle2,
  XCircle,
  User,
  Info,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { DashboardFilters } from "@/components/dashboard/filters/DashboardFilters";
import { ActionButtons } from "@/components/dashboard/ActionButtons/ActionButtons";

// interface Post {
//   postId: string;
//   content: string;
//   images: string[];
//   status: "pending" | "approved" | "rejected";
//   createdAt: string;
//   doctorInfo?: {
//     fullName: string;
//     privateSpecialization: string;
//   };
// }

interface Post {
  postId: string;
  content: string;
  images: string[];
  status: "pending" | "approved" | "rejected"; // Strict literal types
  createdAt: string;
  doctorInfo?: {
    fullName: string;
    image: string;
    publicSpecialization: string;
    privateSpecialization: string;
  };
}

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("pending");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

  const postTabs = [
    { id: "all-posts", label: "الكل" },
    { id: "pending", label: "قيد الانتظار" },
    { id: "approved-posts", label: "المقبولة" },
    { id: "rejected-posts", label: "المرفوضة" },
  ];

  // --- 2. AUTHENTICATED FETCH LOGIC ---
  const fetchPosts = async (signal: AbortSignal) => {
    try {
      setLoading(true);

      const token =
        typeof window !== "undefined"
          ? localStorage.getItem("access_token")
          : null;

      const endpoint =
        statusFilter === "all-posts"
          ? "/admin/posts"
          : `/admin/posts/${statusFilter}`;

      console.log(
        `📡 Fetching from: ${endpoint} | Token: ${token ? "✅" : "❌"}`,
      );

      await new Promise((resolve) => setTimeout(resolve, 800));

      if (signal.aborted) return;

      let filtered = [...MOCK_POSTS];

      if (statusFilter !== "all-posts") {
        const targetStatus =
          statusFilter === "approved-posts"
            ? "approved"
            : statusFilter === "rejected-posts"
              ? "rejected"
              : "pending";

        filtered = MOCK_POSTS.filter((p) => p.status === targetStatus);
      }

      if (selectedDate) {
        filtered = filtered.filter(
          (p) =>
            new Date(p.createdAt).toLocaleDateString() ===
            selectedDate.toLocaleDateString(),
        );
      }

      setPosts(filtered);
    } catch (error: any) {
      if (error.name === "AbortError") {
        console.log("Request aborted");
        return;
      }

      console.error("Fetch failed", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (postId: string, action: "approve" | "reject") => {
    // const token = localStorage.getItem("access_token");
    const token =
      typeof window !== "undefined"
        ? localStorage.getItem("access_token")
        : null;
    console.log(
      `🚀 POST /admin/${postId}/${action} | Using Token: ${token ? "✅" : "❌"}`,
    );

    const newStatus: Post["status"] =
      action === "approve" ? "approved" : "rejected";

    setPosts((prev) =>
      prev
        .map((p) => (p.postId === postId ? { ...p, status: newStatus } : p))
        .filter((p) =>
          statusFilter === "all-posts"
            ? true
            : p.status ===
              (statusFilter === "approved-posts"
                ? "approved"
                : statusFilter === "rejected-posts"
                  ? "rejected"
                  : "pending"),
        ),
    );
  };

  useEffect(() => {
    const controller = new AbortController();

    fetchPosts(controller.signal);

    return () => {
      controller.abort();
    };
  }, [statusFilter, selectedDate]);

  const sortedPosts = useMemo(() => {
    return [...posts].sort((a, b) => {
      const timeA = new Date(a.createdAt).getTime();
      const timeB = new Date(b.createdAt).getTime();
      return sortOrder === "newest" ? timeB - timeA : timeA - timeB;
    });
  }, [posts, sortOrder]);

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 sm:p-6 lg:p-10" dir="rtl">
      <div className="max-w-6xl mx-auto">
        {/* RESPONSIVE HEADER */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 flex items-center gap-3">
            <FileText className="text-[#14b8a6]" size={36} />
            إدارة المنشورات
          </h1>
          <div className="bg-teal-50 text-teal-700 px-4 py-2 rounded-2xl text-xs font-bold border border-teal-100 flex items-center gap-2">
            <Info size={16} />
            يتم إرسال الـ Token تلقائياً في الترويسة
          </div>
        </div>

        {/* FILTERS SECTION */}
        <div className="bg-white rounded-[2rem] p-4 sm:p-8 shadow-sm border border-slate-100 mb-8 overflow-x-auto">
          <DashboardFilters
            tabs={postTabs}
            activeStatus={statusFilter}
            onStatusChange={setStatusFilter}
            onSortChange={setSortOrder}
            onDateChange={setSelectedDate}
            selectedDate={selectedDate}
          />
        </div>

        {/* POSTS FEED */}
        <div className="grid grid-cols-1 gap-6">
          {loading ? (
            <div className="flex flex-col items-center py-20 gap-4">
              <Loader2 className="animate-spin text-teal-500" size={48} />
              <p className="text-slate-400 font-bold">جاري تحميل البيانات...</p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {sortedPosts.length > 0 ? (
                sortedPosts.map((post) => (
                  <motion.div
                    key={post.postId}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-8 shadow-sm border border-slate-100"
                  >
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* 1. Main Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-5">
                          <div className="w-12 h-12 bg-slate-100 rounded-full shrink-0 flex items-center justify-center border border-slate-200">
                            <User className="text-slate-400" size={24} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-slate-800 text-base md:text-lg truncate">
                              {post.doctorInfo?.fullName ?? "غير معروف"}
                            </h3>
                            <p className="text-xs text-slate-400 truncate">
                              {post.doctorInfo?.privateSpecialization ??
                                "غير معروف"}
                            </p>
                          </div>
                          <div className="text-slate-400 text-[10px] md:text-xs flex items-center gap-1 bg-slate-50 px-3 py-1.5 rounded-full whitespace-nowrap">
                            <CalendarIcon size={12} />
                            {new Date(post.createdAt).toLocaleDateString(
                              "ar-SY",
                            )}
                          </div>
                        </div>

                        <p className="text-slate-700 text-sm md:text-base leading-relaxed mb-6">
                          {post.content}
                        </p>

                        {/* {post.images.length > 0 && ( */}
                        {post.images?.length > 0 && (
                          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                            {post.images.map((img: string, i: number) => (
                              <div
                                key={i}
                                className="aspect-square rounded-2xl overflow-hidden border border-slate-100"
                              >
                                <img
                                  src={img}
                                  className="w-full h-full object-cover"
                                  alt="post attachment"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* 2. Responsive Action Sidebar */}
                      <div className="shrink-0 w-full lg:w-72 flex flex-col justify-center border-t lg:border-t-0 lg:border-r border-slate-50 pt-6 lg:pt-0 lg:pr-8">
                        <ActionButtons
                          status={post.status}
                          onAccept={() => handleAction(post.postId, "approve")}
                          onRefuse={() => handleAction(post.postId, "reject")}
                          variant="full"
                        />

                        {post.status !== "pending" && (
                          <div
                            className={`
                            flex items-center justify-center gap-3 py-4 rounded-2xl font-bold text-sm
                            ${post.status === "approved" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}
                          `}
                          >
                            {post.status === "approved" ? (
                              <CheckCircle2 size={18} />
                            ) : (
                              <XCircle size={18} />
                            )}
                            تم {post.status === "approved" ? "القبول" : "الرفض"}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="py-32 text-center bg-white rounded-[2rem] border-2 border-dashed border-slate-100">
                  <p className="text-slate-400 font-bold text-lg">
                    لا يوجد منشورات حالياً في هذا القسم
                  </p>
                </div>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}

// --- 1. MOCK DATA ENGINE ---
const MOCK_POSTS: Post[] = [
  {
    postId: "p1",
    content:
      "هل يمكن استخدام زيت الزيتون لعلاج جفاف العين؟ أرجو الإفادة من المختصين حول هذا الموضوع الطبي الهام لسلامة الجميع.",
    images: [
      "https://picsum.photos/400/300?random=1",
      "https://picsum.photos/400/300?random=2",
    ],
    status: "pending",
    doctorInfo: {
      fullName: "د. خالد العلي",
      image: "https://i.pravatar.cc/150?u=p1",
      publicSpecialization: "طب بشري",
      privateSpecialization: "طب العيون",
    },
    createdAt: new Date().toISOString(),
  },
  {
    postId: "p2",
    content:
      "نصائح هامة للتعامل مع نزلات البرد الحادة عند الأطفال في فصل الشتاء وتجنب المضاعفات.",
    images: [],
    status: "pending",
    doctorInfo: {
      fullName: "د. ريم الحسن",
      image: "https://i.pravatar.cc/150?u=p2",
      publicSpecialization: "طب بشري",
      privateSpecialization: "أطفال",
    },
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    postId: "p3",
    content: "دراسة حديثة حول تأثير الصيام المتقطع على مستويات السكر في الدم.",
    images: ["https://picsum.photos/400/300?random=3"],
    status: "approved",
    doctorInfo: {
      fullName: "د. سمير صبري",
      image: "https://i.pravatar.cc/150?u=p3",
      publicSpecialization: "طب بشري",
      privateSpecialization: "سكري وغدد",
    },
    createdAt: "2026-03-20T10:00:00Z",
  },
  {
    postId: "p4",
    content: "تم رفض هذا المنشور لمخالفته المعايير الطبية المعتمدة في المنصة.",
    images: [],
    status: "rejected",
    doctorInfo: {
      fullName: "د. أحمد المنصور",
      image: "https://i.pravatar.cc/150?u=p4",
      publicSpecialization: "طب بشري",
      privateSpecialization: "جراحة عامة",
    },
    createdAt: "2026-03-15T08:30:00Z",
  },
];
