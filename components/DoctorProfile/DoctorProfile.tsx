"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  ArrowRight,
  Calendar,
  Award,
  Image as ImageIcon,
  FileText,
  ShieldCheck,
  CheckCircle2,
  Percent,
  Clock,
} from "lucide-react";

interface Props {
  doctor: any; // Data passed from UserGrid after clicking "زيارة الملف الشخصي"
  onBack: () => void;
}

export default function DoctorProfile({ doctor, onBack }: Props) {
  const [activeTab, setActiveTab] = useState("الملف الشخصي");

  // Helper for gender-based placeholders
  const avatarUrl =
    doctor.image ||
    (doctor.gender === "male"
      ? "https://avatar.iran.liara.run/public/boy"
      : "https://avatar.iran.liara.run/public/girl");

  // Extract phone safely
  const mainPhone = doctor.phones?.[0]?.normal?.[0] || "غير متوفر";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-6xl mx-auto pb-20"
      dir="rtl"
    >
      {/* Back Navigation */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-400 hover:text-cyan-600 font-bold mb-6 transition-all group px-4"
      >
        <ArrowRight size={20} className="group-hover:translate-x-1" />
        <span>العودة لوحة التحكم</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 px-4">
        {/* RIGHT SIDEBAR: Contact & Location */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
            <h3 className="font-black text-[#0f2a44] mb-6 text-xl border-r-4 border-cyan-500 pr-3">
              التواصل والموقع
            </h3>

            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-4 border border-slate-100">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-cyan-600 shadow-sm">
                  <Phone size={22} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-black">
                    رقم الهاتف الأساسي
                  </p>
                  <p className="text-sm font-black text-[#0f2a44]" dir="ltr">
                    {mainPhone}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-4 border border-slate-100">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-cyan-600 shadow-sm">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-black">
                    العنوان بالتفصيل
                  </p>
                  <p className="text-sm font-black text-[#0f2a44]">
                    {doctor.city} - {doctor.subcity}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="text-xs font-black text-slate-400 mb-4 uppercase tracking-widest">
                التخصص الدقيق
              </h4>
              <div className="inline-flex items-center gap-2 bg-cyan-50 text-cyan-700 px-4 py-2 rounded-xl text-xs font-black border border-cyan-100">
                <CheckCircle2 size={14} />
                {doctor.privateSpecialization?.replace("_", " ")}
              </div>
            </div>
          </div>

          <div className="bg-[#0f2a44] rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden">
            <Percent
              className="absolute -left-4 -bottom-4 text-white/5"
              size={150}
            />
            <h3 className="font-black text-xl mb-2 relative z-10">
              جاهزية الحساب
            </h3>
            <p className="text-slate-400 text-xs mb-6 relative z-10">
              نسبة اكتمال البيانات المطلوبة للنشر
            </p>
            <div className="relative z-10 flex items-end gap-2">
              <span className="text-5xl font-black text-cyan-400">
                {doctor.profileCompletionPercentage}%
              </span>
            </div>
            <div className="w-full bg-white/10 h-2 rounded-full mt-4 relative z-10">
              <div
                className="bg-cyan-400 h-full rounded-full"
                style={{ width: `${doctor.profileCompletionPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* MAIN CONTENT AREA */}
        <div className="lg:col-span-8 space-y-6">
          {/* Header Profile Card */}
          <div className="bg-white rounded-[3rem] p-10 shadow-sm border border-slate-100 relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-center gap-10">
              <div className="relative shrink-0">
                <div className="w-44 h-44 rounded-[3.5rem] overflow-hidden ring-[12px] ring-slate-50 shadow-2xl transition-transform hover:scale-105 duration-500">
                  <img
                    src={avatarUrl}
                    className="w-full h-full object-cover"
                    alt={doctor.fullName}
                  />
                </div>
                <div className="absolute bottom-2 left-2 bg-emerald-500 text-white p-2 rounded-2xl border-4 border-white shadow-lg">
                  <ShieldCheck size={24} />
                </div>
              </div>

              <div className="flex-1 text-center md:text-right">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
                  <h2 className="text-4xl font-black text-[#0f2a44]">
                    د. {doctor.fullName}
                  </h2>
                  <span className="bg-emerald-50 text-emerald-600 text-[10px] font-black px-3 py-1 rounded-lg border border-emerald-100">
                    نشط وموثق
                  </span>
                </div>
                <p className="text-cyan-600 font-black text-xl mb-4">
                  {doctor.publicSpecialization?.replace("_", " ")}
                </p>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                  <div className="flex items-center gap-2 text-slate-400 font-bold text-sm bg-slate-50 px-4 py-2 rounded-xl">
                    <Clock size={16} className="text-cyan-500" />
                    <span>
                      انضم في{" "}
                      {new Date(doctor.createdAt).toLocaleDateString("ar-EG")}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 font-bold text-sm bg-slate-50 px-4 py-2 rounded-xl">
                    <MapPin size={16} className="text-cyan-500" />
                    <span>{doctor.city}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-100 gap-10 px-10">
            {["الملف الشخصي", "النشاط", "المستندات"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-black transition-all relative ${
                  activeTab === tab
                    ? "text-cyan-600"
                    : "text-slate-300 hover:text-slate-400"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="tabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-1.5 bg-cyan-500 rounded-full"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Content Based on Tabs */}
          <div className="min-h-75">
            <AnimatePresence mode="wait">
              {activeTab === "الملف الشخصي" && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 relative group overflow-hidden">
                      <div className="absolute top-0 left-0 w-2 h-full bg-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <Award className="text-cyan-500 mb-6" size={40} />
                      <h4 className="font-black text-xl text-[#0f2a44] mb-3">
                        الاعتمادات العلمية
                      </h4>
                      <p className="text-slate-500 text-sm font-bold leading-loose">
                        مسجل كأخصائي{" "}
                        {doctor.privateSpecialization?.replace("_", " ")} معتمد
                        في نظام طبابتي. تم التحقق من رقم الهاتف والموقع
                        الجغرافي.
                      </p>
                    </div>

                    <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 relative group overflow-hidden">
                      <div className="absolute top-0 left-0 w-2 h-full bg-[#0f2a44] opacity-0 group-hover:opacity-100 transition-opacity" />
                      <Calendar className="text-[#0f2a44] mb-6" size={40} />
                      <h4 className="font-black text-xl text-[#0f2a44] mb-3">
                        تاريخ التسجيل
                      </h4>
                      <p className="text-slate-500 text-sm font-bold leading-loose">
                        تم إنشاء هذا الحساب في{" "}
                        {new Date(doctor.createdAt).toLocaleTimeString(
                          "ar-EG",
                          { hour: "2-digit", minute: "2-digit" },
                        )}{" "}
                        من يوم{" "}
                        {new Date(doctor.createdAt).toLocaleDateString("ar-EG")}
                        .
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "المستندات" && (
                <motion.div
                  key="docs"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white p-10 rounded-[2.5rem] border border-slate-100 flex flex-col items-center text-center"
                >
                  <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-300 mb-6">
                    <FileText size={40} />
                  </div>
                  <h4 className="font-black text-[#0f2a44] text-lg mb-2">
                    لا توجد ملفات مرفوعة حالياً
                  </h4>
                  <p className="text-slate-400 font-bold text-sm">
                    لم يقم الطبيب بإرفاق صور الشهادات أو الهوية بعد.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
