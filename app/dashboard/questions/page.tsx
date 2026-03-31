"use client";
import React, { useState, useMemo } from "react";
import { Calendar, Filter, ChevronDown, Search, X } from "lucide-react";

// 1. DATA TYPE DEFINITION
interface QuestionItem {
  id: number;
  name: string;
  question: string;
  status: "pending" | "accepted" | "refused";
  date: string; // YYYY-MM-DD
  gender: "male" | "female";
  image: string | null;
  initials: string;
}

// 2. MOCK DATA
const mockQuestions: QuestionItem[] = [
  {
    id: 1,
    name: "ملاك كرمل",
    question: "ما هي العوامل التي تزيد احتمالات الإصابة بآلام أسفل الظهر؟",
    status: "pending",
    date: "2026-03-31",
    gender: "female",
    image: null,
    initials: "MK",
  },
  {
    id: 2,
    name: "أحمد منصور",
    question: "هل يؤثر نقص فيتامين د على جودة النوم بشكل مباشر؟",
    status: "accepted",
    date: "2026-03-31",
    gender: "male",
    image: "https://i.pravatar.cc/150?u=ahmed",
    initials: "AM",
  },
  {
    id: 3,
    name: "سارة العلي",
    question: "متى يجب البدء في إعطاء الطفل المكملات الغذائية؟",
    status: "refused",
    date: "2026-03-30",
    gender: "female",
    image: null,
    initials: "SA",
  },
  {
    id: 4,
    name: "خالد الزهراني",
    question: "ما هي أفضل التمارين الرياضية لمرضى السكري من النوع الثاني؟",
    status: "pending",
    date: "2026-03-30",
    gender: "male",
    image: null,
    initials: "KZ",
  },
  {
    id: 5,
    name: "ليلى محمود",
    question: "أعاني من صداع نصفي متكرر، هل هناك نظام غذائي معين يساعد؟",
    status: "accepted",
    date: "2026-03-29",
    gender: "female",
    image: "https://i.pravatar.cc/150?u=layla",
    initials: "LM",
  },
  {
    id: 6,
    name: "عمر الخطيب",
    question: "ما هي المدة المثالية للراحة بين مجموعات التمارين السويدية؟",
    status: "refused",
    date: "2026-03-28",
    gender: "male",
    image: null,
    initials: "OK",
  },
];

const QuestionsPage = () => {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [dateFilter, setDateFilter] = useState<string>("");

  // 3. FILTERING & FIXED SORTING LOGIC
  const filteredQuestions = useMemo(() => {
    return mockQuestions
      .filter((q) => {
        const matchesStatus =
          statusFilter === "all" || q.status === statusFilter;
        const matchesDate = !dateFilter || q.date === dateFilter;
        return matchesStatus && matchesDate;
      })
      .sort((a, b) => {
        // FIXED: Using .getTime() to ensure we subtract numbers
        const timeA = new Date(a.date).getTime();
        const timeB = new Date(b.date).getTime();

        return sortOrder === "newest" ? timeB - timeA : timeA - timeB;
      });
  }, [statusFilter, sortOrder, dateFilter]);

  // 4. AVATAR RENDERER
  const renderAvatar = (item: QuestionItem) => {
    if (item.image) {
      return (
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      );
    }
    const bgColor = item.gender === "female" ? "bg-[#D1E9F6]" : "bg-[#E2E8F0]";
    const textColor =
      item.gender === "female" ? "text-[#0E9F97]" : "text-slate-500";

    return (
      <div
        className={`w-full h-full flex items-center justify-center text-[11px] font-bold ${bgColor} ${textColor}`}
      >
        {item.initials}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] p-6 md:p-12" dir="rtl">
      <div className="max-w-5xl mx-auto">
        {/* FILTERS HEADER */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <h1 className="text-xl font-black text-slate-800 ml-4">الأسئلة</h1>

            {/* Calendar Input */}
            <div className="relative flex-1 md:flex-none">
              <Calendar
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                size={16}
              />
              <input
                type="date"
                className="w-full pr-10 pl-8 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
              />
              {dateFilter && (
                <button
                  onClick={() => setDateFilter("")}
                  className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-500"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Status Filter */}
            <div className="relative flex-1 md:flex-none">
              <select
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 pl-10 text-sm font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">الحالة: الكل</option>
                <option value="pending">قيد الانتظار</option>
                <option value="accepted">مقبول</option>
                <option value="refused">مرفوض</option>
              </select>
              <ChevronDown
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>

            {/* Sort Order */}
            <div className="relative flex-1 md:flex-none">
              <select
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 pl-10 text-sm font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer"
                value={sortOrder}
                onChange={(e) =>
                  setSortOrder(e.target.value as "newest" | "oldest")
                }
              >
                <option value="newest">الأحدث</option>
                <option value="oldest">الأقدم</option>
              </select>
              <Filter
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>
        </div>

        {/* LIST CONTAINER */}
        <div className="space-y-4">
          {filteredQuestions.map((q) => (
            <div
              key={q.id}
              className="bg-white p-5 rounded-2xl border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-md transition-shadow"
            >
              {/* BUTTONS (LEFT) */}
              <div className="flex items-center gap-3 w-full md:w-auto order-2 md:order-1">
                <button className="flex-1 md:flex-none px-10 py-2.5 bg-[#0E9F97] text-white rounded-xl font-bold text-sm hover:bg-[#0c8a83] active:scale-95 transition-all shadow-sm">
                  قبول
                </button>
                <button className="flex-1 md:flex-none px-10 py-2.5 bg-[#B95C5C] text-white rounded-xl font-bold text-sm hover:bg-[#a14b4b] active:scale-95 transition-all shadow-sm">
                  رفض
                </button>
              </div>

              {/* INFO (RIGHT) */}
              <div className="flex items-center gap-5 flex-1 text-right order-1 md:order-2 w-full">
                <div className="flex-1">
                  <div className="flex items-center justify-end gap-3 mb-1">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        q.status === "accepted"
                          ? "bg-green-50 text-green-600"
                          : q.status === "refused"
                            ? "bg-rose-50 text-rose-600"
                            : "bg-amber-50 text-amber-600"
                      }`}
                    >
                      {q.status === "pending" ? "قيد المراجعة" : q.status}
                    </span>
                    <h3 className="font-bold text-slate-800 text-base">
                      {q.name}
                    </h3>
                  </div>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">
                    {q.question}
                  </p>
                </div>

                {/* AVATAR */}
                <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 border-[3px] border-slate-50 shadow-sm">
                  {renderAvatar(q)}
                </div>
              </div>
            </div>
          ))}

          {/* EMPTY STATE */}
          {filteredQuestions.length === 0 && (
            <div className="py-32 flex flex-col items-center justify-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <Search className="text-slate-300" size={32} />
              </div>
              <p className="text-slate-400 font-bold">
                لا يوجد نتائج تطابق بحثك
              </p>
              <button
                onClick={() => {
                  setStatusFilter("all");
                  setDateFilter("");
                }}
                className="mt-2 text-teal-600 text-sm underline font-bold"
              >
                إعادة ضبط الفلاتر
              </button>
            </div>
          )}
        </div>

        {/* Footer info matching screenshot */}
        <div className="mt-10 pt-6 border-t border-slate-100 flex justify-end">
          <p className="text-xs font-black text-slate-900 tracking-wider">
            2026-3-31
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuestionsPage;
