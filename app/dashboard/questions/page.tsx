"use client";

import React, { useState, useEffect, useMemo } from "react";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Question {
  questionId: string;
  userId: string;
  username: string;
  userImage?: string | null;
  content: string;
  images: string[];
  approvalStatus: "draft" | "approved" | "rejected";
  createdAt: string;
}

export default function QuestionsPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [currentQuestionId, setCurrentQuestionId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const tabs = [
    { id: "all", label: "الكل" },
    { id: "draft", label: "قيد الانتظار" },
    { id: "approved", label: "المقبولة" },
    { id: "rejected", label: "المرفوضة" },
  ];

  // --- FETCH QUESTIONS ---
  const fetchQuestions = async (pageNumber: number, append = false) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) throw new Error("Token not found");

      const queryParams = new URLSearchParams();
      queryParams.append("page", pageNumber.toString());
      queryParams.append("limit", "10");
      if (statusFilter !== "all")
        queryParams.append("approvalStatus", statusFilter);
      if (selectedDate) {
        const dateStr = selectedDate.toISOString().split("T")[0];
        queryParams.append("dateFrom", dateStr);
        queryParams.append("dateTo", dateStr);
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_ADMIN_DASHBOARD_API_URL}/admin/all-questions?${queryParams.toString()}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!res.ok) throw new Error("Failed to fetch questions");

      const data = await res.json();
      setQuestions((prev) =>
        append ? [...prev, ...data.questions.data] : data.questions.data
      );
      setTotalPages(data.meta.totalPages || 1);
      setPage(pageNumber);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // --- APPROVE / REJECT ---
  const handleAction = async (
    questionId: string,
    action: "approve" | "reject",
    reason?: string
  ) => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;

    const endpoint =
      action === "approve"
        ? `${process.env.NEXT_PUBLIC_ADMIN_DASHBOARD_API_URL}/admin/approve-questions`
        : `${process.env.NEXT_PUBLIC_ADMIN_DASHBOARD_API_URL}/admin/reject-questions`;

    const body: any = { questionIds: [questionId] };
    if (action === "reject" && reason) body.reason = reason;

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error("Action failed");

      // Update local state
      const newStatus: "approved" | "rejected" =
        action === "approve" ? "approved" : "rejected";

      setQuestions((prev) =>
        prev
          .map((q) =>
            q.questionId === questionId ? { ...q, approvalStatus: newStatus } : q
          )
          .filter((q) =>
            statusFilter === "all" ? true : q.approvalStatus === statusFilter
          )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const openRejectDialog = (questionId: string) => {
    setCurrentQuestionId(questionId);
    setRejectReason("");
    setRejectDialogOpen(true);
  };

  const submitReject = () => {
    if (!currentQuestionId) return;
    handleAction(currentQuestionId, "reject", rejectReason);
    setRejectDialogOpen(false);
  };

  useEffect(() => {
    fetchQuestions(1, false);
  }, [statusFilter, selectedDate]);

  const sortedQuestions = useMemo(() => {
    return [...questions].sort((a, b) => {
      const timeA = new Date(a.createdAt).getTime();
      const timeB = new Date(b.createdAt).getTime();
      return sortOrder === "newest" ? timeB - timeA : timeA - timeB;
    });
  }, [questions, sortOrder]);

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 sm:p-6 lg:p-10" dir="rtl">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 flex items-center gap-3">
            <FileText className="text-[#14b8a6]" size={36} />
            إدارة الأسئلة
          </h1>
        </div>

        {/* FILTERS */}
        <div className="bg-white rounded-[2rem] p-4 sm:p-8 shadow-sm border border-slate-100 mb-8 overflow-x-auto">
          <DashboardFilters
            tabs={tabs}
            activeStatus={statusFilter}
            onStatusChange={setStatusFilter}
            onSortChange={setSortOrder}
            onDateChange={setSelectedDate}
            selectedDate={selectedDate}
          />
        </div>

        {/* QUESTIONS */}
        <div className="grid grid-cols-1 gap-6">
          <AnimatePresence mode="popLayout">
            {sortedQuestions.map((q) => (
              <motion.div
                key={q.questionId}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-8 shadow-sm border border-slate-100"
              >
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-12 h-12 bg-slate-100 rounded-full shrink-0 flex items-center justify-center border border-slate-200">
                        <User className="text-slate-400" size={24} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-slate-800 text-base md:text-lg truncate">
                          {q.username || "غير معروف"}
                        </h3>
                      </div>
                      <div className="text-slate-400 text-[10px] md:text-xs flex items-center gap-1 bg-slate-50 px-3 py-1.5 rounded-full whitespace-nowrap">
                        <CalendarIcon size={12} />
                        {new Date(q.createdAt).toLocaleDateString("ar-SY")}
                      </div>
                    </div>

                    <p className="text-slate-700 text-sm md:text-base leading-relaxed mb-6">
                      {q.content}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="shrink-0 w-full lg:w-72 flex flex-col justify-center border-t lg:border-t-0 lg:border-r border-slate-50 pt-6 lg:pt-0 lg:pr-8">
                    <ActionButtons
                      status={
                        q.approvalStatus === "draft" ? "pending" : q.approvalStatus
                      }
                      onAccept={() => handleAction(q.questionId, "approve")}
                      onRefuse={() => openRejectDialog(q.questionId)}
                      variant="full"
                    />

                    {q.approvalStatus !== "draft" && (
                      <div
                        className={`flex items-center justify-center gap-3 py-4 rounded-2xl font-bold text-sm
                        ${
                          q.approvalStatus === "approved"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-rose-50 text-rose-600"
                        }
                      `}
                      >
                        {q.approvalStatus === "approved" ? (
                          <CheckCircle2 size={18} />
                        ) : (
                          <XCircle size={18} />
                        )}
                        تم {q.approvalStatus === "approved" ? "القبول" : "الرفض"}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* LOAD MORE */}
          {!loading && page < totalPages && (
            <div className="flex justify-center mt-6">
              <button
                onClick={() => fetchQuestions(page + 1, true)}
                className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-2xl transition-all"
              >
                تحميل المزيد
              </button>
            </div>
          )}

          {loading && (
            <div className="flex justify-center py-10">
              <Loader2 className="animate-spin text-teal-500" size={36} />
            </div>
          )}
        </div>
      </div>

      {/* --- REJECT REASON DIALOG --- */}
      <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>سبب رفض السؤال (بالعربية)</DialogTitle>
          </DialogHeader>
          <Input
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="أدخل سبب الرفض هنا"
          />
          <DialogFooter className="mt-4 flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setRejectDialogOpen(false)}>
              إلغاء
            </Button>
            <Button onClick={submitReject}>رفض السؤال</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}