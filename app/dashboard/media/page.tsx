"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  LayoutGrid,
  Clock,
  CheckCircle2,
  XCircle,
  Activity,
  Image as ImageIcon,
  Users,
} from "lucide-react";
import DoctorActivitySidebar from "@/components/media/activedoctors";
import PostsView from "@/components/media/PostsView";
import GalleryView from "@/components/media/GalleryView";

const MOCK_DOCTORS = [
  {
    id: "1",
    name: "د. مجدي أمين",
    specialty: "اختصاص نسائية وتوليد",
    count: 3,
    image: "https://i.pravatar.cc/150?u=magdy",
    status: "online" as const,
  },
  {
    id: "2",
    name: "د. سارة الأحمد",
    specialty: "أخصائية جراحة عامة",
    count: 5,
    image: "https://i.pravatar.cc/150?u=sara",
    status: "busy" as const,
  },
  {
    id: "3",
    name: "د. علي منصور",
    specialty: "طب الأطفال",
    count: 0,
    image: "https://i.pravatar.cc/150?u=ali",
    status: "away" as const,
  },
];

type StatusFilter = "pending" | "accepted" | "refused";
type ViewType = "posts" | "gallery";

export default function AdminMediaDashboard() {
  const [mounted, setMounted] = useState(false);
  const [selectedDocId, setSelectedDocId] = useState("1");
  const [view, setView] = useState<ViewType>("posts");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("pending");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  const statusConfig = {
    pending: {
      label: "قيد الانتظار",
      icon: Clock,
      color: "amber",
      bgLight: "bg-amber-50",
      textDark: "text-amber-700",
      count: 12,
      gradient: "from-amber-500 to-orange-500",
    },
    accepted: {
      label: "مقبول",
      icon: CheckCircle2,
      color: "emerald",
      bgLight: "bg-emerald-50",
      textDark: "text-emerald-700",
      count: 48,
      gradient: "from-emerald-500 to-teal-500",
    },
    refused: {
      label: "مرفوض",
      icon: XCircle,
      color: "rose",
      bgLight: "bg-rose-50",
      textDark: "text-rose-700",
      count: 3,
      gradient: "from-rose-500 to-pink-500",
    },
  };

  const filteredDoctors = MOCK_DOCTORS.filter(
    (doc) =>
      doc.name.includes(searchQuery) || doc.specialty.includes(searchQuery),
  );

  if (!mounted) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50/30 to-slate-50">
        <div className="max-w-400 mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
          <div className="animate-pulse">
            <div className="h-32 bg-slate-200 rounded-2xl mb-4"></div>
            <div className="h-64 bg-slate-200 rounded-2xl"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50/30 to-slate-50 overflow-x-hidden">
      <div className="max-w-400 mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        <div className="flex flex-col md:flex-row-reverse gap-6">
          {/* Sidebar */}
          <div className="w-full md:w-96 lg:w-100 shrink-0">
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/80 backdrop-blur-xl rounded-3xl sm:rounded-[2.5rem] p-5 sm:p-7 shadow-xl shadow-slate-200/50 border border-white/50 sticky top-6"
            >
              <div className="flex items-center justify-between mb-6 sm:mb-8 px-2">
                {!isSearchOpen ? (
                  <>
                    <div>
                      <h3 className="font-black text-lg sm:text-xl text-slate-800">
                        تفاعل جديد
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                        <Users size={12} />
                        <span>{filteredDoctors.length} أطباء نشطاء</span>
                      </p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsSearchOpen(true)}
                      className="p-2 bg-slate-100 rounded-xl text-slate-500 hover:text-cyan-600 hover:bg-cyan-50 transition-all duration-300"
                    >
                      <Search size={20} />
                    </motion.button>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center w-full gap-2"
                  >
                    <div className="flex-1 relative">
                      <Search
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                        size={16}
                      />
                      <input
                        autoFocus
                        type="text"
                        placeholder="بحث عن طبيب..."
                        className="w-full bg-slate-50 rounded-xl pl-4 pr-10 py-2.5 text-sm outline-none border border-slate-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 transition-all"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <button
                      onClick={() => {
                        setIsSearchOpen(false);
                        setSearchQuery("");
                      }}
                      className="text-xs font-bold text-rose-500 hover:text-rose-600 transition-colors px-3 py-2 whitespace-nowrap"
                    >
                      إلغاء
                    </button>
                  </motion.div>
                )}
              </div>

              <DoctorActivitySidebar
                activeDoctors={filteredDoctors}
                selectedId={selectedDocId}
                onSelectDoctor={setSelectedDocId}
              />
            </motion.aside>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <div className="bg-white/80 backdrop-blur-md rounded-3xl sm:rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-white/50 overflow-hidden">
              {/* Modern Status Control */}
              <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-slate-100">
                {/* Desktop View */}
                <div className="hidden md:block p-6 lg:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(statusConfig).map(([key, config]) => (
                        <motion.button
                          key={key}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setStatusFilter(key as StatusFilter)}
                          className={`
                            relative px-4 lg:px-6 py-2.5 lg:py-3 rounded-2xl font-bold text-sm transition-all duration-300
                            flex items-center gap-2 lg:gap-3 whitespace-nowrap
                            ${
                              statusFilter === key
                                ? `${config.bgLight} ${config.textDark} shadow-md`
                                : "text-slate-500 hover:bg-slate-50"
                            }
                          `}
                        >
                          <config.icon size={18} />
                          <span className="hidden sm:inline">
                            {config.label}
                          </span>
                          <span className="sm:hidden">
                            {config.label.slice(0, 2)}
                          </span>
                          <span
                            className={`
                            text-xs px-2 py-0.5 rounded-full
                            ${statusFilter === key ? config.bgLight : "bg-slate-100"} 
                            ${statusFilter === key ? config.textDark : "text-slate-500"}
                          `}
                          >
                            {config.count}
                          </span>
                          {statusFilter === key && (
                            <motion.div
                              layoutId="activeStatus"
                              className="absolute inset-0 rounded-2xl border-2"
                              style={{
                                borderColor: `var(--${config.color}-200)`,
                              }}
                              transition={{
                                type: "spring",
                                bounce: 0.2,
                                duration: 0.6,
                              }}
                            />
                          )}
                        </motion.button>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex bg-slate-100/80 rounded-xl p-1 gap-1">
                        <button
                          onClick={() => setView("posts")}
                          className={`
                            px-4 py-2 rounded-lg text-sm font-bold transition-all
                            flex items-center gap-2 whitespace-nowrap
                            ${
                              view === "posts"
                                ? "bg-white text-slate-800 shadow-sm"
                                : "text-slate-500 hover:text-slate-700"
                            }
                          `}
                        >
                          <LayoutGrid size={16} />
                          <span className="hidden sm:inline">المنشورات</span>
                          <span className="sm:hidden">منشورات</span>
                        </button>
                        <button
                          onClick={() => setView("gallery")}
                          className={`
                            px-4 py-2 rounded-lg text-sm font-bold transition-all
                            flex items-center gap-2 whitespace-nowrap
                            ${
                              view === "gallery"
                                ? "bg-white text-slate-800 shadow-sm"
                                : "text-slate-500 hover:text-slate-700"
                            }
                          `}
                        >
                          <ImageIcon size={16} />
                          <span className="hidden sm:inline">المعرض</span>
                          <span className="sm:hidden">معرض</span>
                        </button>
                      </div>

                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() =>
                          setSortOrder(
                            sortOrder === "newest" ? "oldest" : "newest",
                          )
                        }
                        className="group relative p-2.5 bg-slate-100/80 hover:bg-cyan-50 rounded-xl transition-all duration-300 shrink-0"
                      >
                        <Filter
                          size={18}
                          className="text-cyan-600 group-hover:scale-110 transition-transform"
                        />
                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-[10px] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                          {sortOrder === "newest"
                            ? "الأحدث أولاً"
                            : "الأقدم أولاً"}
                        </span>
                      </motion.button>
                    </div>
                  </div>
                </div>

                {/* Mobile View */}
                <div className="md:hidden p-4">
                  <div className="overflow-x-auto scrollbar-hide pb-2 -mx-1 px-1">
                    <div className="flex gap-2 min-w-max">
                      {Object.entries(statusConfig).map(([key, config]) => (
                        <motion.button
                          key={key}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setStatusFilter(key as StatusFilter)}
                          className={`
                            px-4 py-2.5 rounded-xl font-bold text-sm transition-all
                            flex items-center gap-2 whitespace-nowrap
                            ${
                              statusFilter === key
                                ? `${config.bgLight} ${config.textDark} shadow-md`
                                : "bg-slate-50 text-slate-600"
                            }
                          `}
                        >
                          <config.icon size={16} />
                          <span>{config.label}</span>
                          <span
                            className={`text-xs ${statusFilter === key ? config.textDark : "text-slate-400"}`}
                          >
                            ({config.count})
                          </span>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex bg-slate-100/80 rounded-xl p-1 flex-1">
                      <button
                        onClick={() => setView("posts")}
                        className={`
                          flex-1 py-2.5 rounded-lg text-sm font-bold transition-all
                          flex items-center justify-center gap-2
                          ${
                            view === "posts"
                              ? "bg-white text-slate-800 shadow-sm"
                              : "text-slate-500"
                          }
                        `}
                      >
                        <LayoutGrid size={16} />
                        <span>منشورات</span>
                      </button>
                      <button
                        onClick={() => setView("gallery")}
                        className={`
                          flex-1 py-2.5 rounded-lg text-sm font-bold transition-all
                          flex items-center justify-center gap-2
                          ${
                            view === "gallery"
                              ? "bg-white text-slate-800 shadow-sm"
                              : "text-slate-500"
                          }
                        `}
                      >
                        <ImageIcon size={16} />
                        <span>معرض</span>
                      </button>
                    </div>

                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        setSortOrder(
                          sortOrder === "newest" ? "oldest" : "newest",
                        )
                      }
                      className="p-2.5 bg-slate-100/80 rounded-xl flex items-center gap-1.5 shrink-0"
                    >
                      <Filter size={16} className="text-cyan-600" />
                      <span className="text-xs font-medium text-slate-600">
                        {sortOrder === "newest" ? "جديد" : "قديم"}
                      </span>
                    </motion.button>
                  </div>
                </div>

                {/* Status Summary */}
                <div className="hidden sm:flex items-center gap-4 px-6 lg:px-8 py-3 bg-linear-to-r from-slate-50/50 to-transparent border-t border-slate-100 overflow-x-auto">
                  <div className="flex items-center gap-2 text-xs text-slate-500 shrink-0">
                    <Activity size={12} />
                    <span>ملخص الحالة:</span>
                  </div>
                  <div className="flex gap-4 flex-wrap">
                    {Object.entries(statusConfig).map(([key, config]) => (
                      <div key={key} className="flex items-center gap-1.5">
                        <div
                          className={`w-2 h-2 rounded-full bg-${config.color}-500`}
                        />
                        <span className="text-xs text-slate-600 whitespace-nowrap">
                          {config.label}:{" "}
                          <span className="font-bold">{config.count}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex-1" />
                  <div className="text-xs text-slate-400 whitespace-nowrap">
                    {view === "posts" ? "عرض المنشورات" : "عرض المعرض"} •{" "}
                    {sortOrder === "newest" ? "الأحدث أولاً" : "الأقدم أولاً"}
                  </div>
                </div>
              </div>

              {/* Content Area */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${view}-${statusFilter}-${sortOrder}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="p-4 sm:p-6 lg:p-8"
                >
                  {view === "posts" ? (
                    <PostsView sortOrder={sortOrder} status={statusFilter} />
                  ) : (
                    <GalleryView sortOrder={sortOrder} status={statusFilter} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
