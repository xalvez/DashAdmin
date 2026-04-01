"use client";

import React, { useState, useMemo } from "react";
import { HelpCircle, Calendar as CalendarIcon, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { DashboardFilters } from "@/components/dashboard/filters/DashboardFilters";
import { ActionButtons } from "@/components/dashboard/ActionButtons/ActionButtons";

// 1. DEFINE TYPES
type QuestionStatus = "pending" | "accepted" | "refused";
type StatusFilter = QuestionStatus | "all";

interface Question {
  id: string;
  user: string;
  question: string;
  date: string;
  status: QuestionStatus;
  category: string;
}

// 2. MOCK DATA
const MOCK_QUESTIONS: Question[] = [
  {
    id: "q1",
    user: "أحمد محمد",
    question: "ما هي أفضل الطرق للوقاية من حساسية الربيع؟",
    date: "2026-03-31",
    status: "pending",
    category: "طب عام"
  },
  {
    id: "q2",
    user: "سارة علي",
    question: "هل يؤثر السهر المتكرر على ضغط الدم بشكل دائم؟",
    date: "2026-03-30",
    status: "pending",
    category: "قلب وأوعية"
  },
  {
    id: "q3",
    user: "محمود حسن",
    question: "نصائح لتخفيف آلام الظهر الناتجة عن الجلوس الطويل.",
    date: "2026-03-28",
    status: "accepted",
    category: "عظام"
  }
];

export default function QuestionsPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("pending");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

  const questionTabs = [
    { id: "all", label: "الكل" },
    { id: "pending", label: "قيد المراجعة" },
    { id: "accepted", label: "مقبولة" },
    { id: "refused", label: "مرفوضة" }
  ];

  // 3. API HANDLERS (Different Payload Example)
  const handleUpdateStatus = async (id: string, newStatus: QuestionStatus) => {
    console.log("Sending Questions API Payload:", {
      questionId: id,
      updatedStatus: newStatus,
      adminActionDate: new Date().toISOString()
    });
  };

  // 4. FILTERING LOGIC
  const filteredQuestions = useMemo(() => {
    return MOCK_QUESTIONS.filter((q) => {
      const matchesStatus = statusFilter === "all" || q.status === statusFilter;
      const matchesDate = !selectedDate || new Date(q.date).toDateString() === selectedDate.toDateString();
      return matchesStatus && matchesDate;
    }).sort((a, b) => {
      const timeA = new Date(a.date).getTime();
      const timeB = new Date(b.date).getTime();
      return sortOrder === "newest" ? timeB - timeA : timeA - timeB;
    });
  }, [statusFilter, sortOrder, selectedDate]);

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 lg:p-10" dir="rtl">
      <div className="max-w-5xl mx-auto">
        
        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-4xl font-black text-slate-900 flex items-center gap-3">
            <HelpCircle className="text-[#14b8a6]" size={36} />
            أسئلة المستخدمين
          </h1>
          <p className="text-slate-500 font-bold mt-2">إدارة والرد على استفسارات المرضى الصحية</p>
        </div>

        {/* FILTERS */}
        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 mb-8">
          <DashboardFilters 
            tabs={questionTabs}
            activeStatus={statusFilter}
            onStatusChange={(val) => setStatusFilter(val as StatusFilter)}
            onSortChange={setSortOrder}
            onDateChange={setSelectedDate}
            selectedDate={selectedDate}
          />
        </div>

        {/* QUESTIONS GRID */}
        <div className="grid grid-cols-1 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredQuestions.length > 0 ? (
              filteredQuestions.map((q) => (
                <motion.div
                  key={q.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white rounded-[2rem] p-6 lg:p-8 shadow-sm border border-slate-100 hover:shadow-md transition-all group"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 bg-teal-50 text-[#14b8a6] text-[10px] font-black rounded-lg uppercase tracking-wider">
                          {q.category}
                        </span>
                        <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                          <CalendarIcon size={12} />
                          <span>{q.date}</span>
                        </div>
                      </div>
                      
                      <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-2">
                        <MessageSquare size={18} className="text-slate-300" />
                        {q.question}
                      </h3>
                      <p className="text-sm text-slate-500">بواسطة: <span className="font-bold">{q.user}</span></p>
                    </div>

                    {/* ACTION BUTTONS COMPONENT */}
                    <div className="shrink-0 w-full md:w-64">
                      <ActionButtons 
                        status={q.status}
                        onAccept={() => handleUpdateStatus(q.id, "accepted")}
                        onRefuse={() => handleUpdateStatus(q.id, "refused")}
                        variant="full"
                      />
                      
                      {/* STATUS DISPLAY FOR NON-PENDING */}
                      {q.status !== "pending" && (
                        <div className={`
                          text-center py-3 rounded-xl font-bold text-sm
                          ${q.status === "accepted" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}
                        `}>
                          تم {q.status === "accepted" ? "القبول" : "الرفض"}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="py-24 text-center bg-white rounded-[2.5rem] border-2 border-dashed border-slate-100">
                <p className="text-slate-400 font-bold">لا توجد أسئلة تطابق الفلاتر المختارة</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}