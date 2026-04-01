"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  ArrowRight,
  LayoutGrid,
  Eye,
  Calendar,
  Award,
  Image as ImageIcon,
  FileText
} from "lucide-react";
import { Doctor } from "@/app/dashboard/doctors/data";

interface Props {
  doctor: Doctor;
  onBack: () => void;
}

export default function DoctorProfile({ doctor, onBack }: Props) {
  const [activeTab, setActiveTab] = useState("الملف الشخصي");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-7xl mx-auto"
      dir="rtl"
    >
      {/* Top Navigation */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-400 hover:text-cyan-600 font-bold mb-6 transition-all group"
      >
        <ArrowRight size={20} className="group-hover:translate-x-1" />
        <span>العودة لصفحة الأطباء</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Right Sidebar: Contact & About */}
        <div className="lg:col-span-4 space-y-6">
          {/* Map & Contact Card */}
          <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-slate-100">
            <h3 className="font-black text-[#0f2a44] mb-4 text-lg">موقع & التواصل</h3>
            <div className="aspect-video bg-slate-100 rounded-3xl mb-6 overflow-hidden relative border border-slate-200">
              <img
                src="https://api.placeholder.com/400/250"
                className="w-full h-full object-cover grayscale opacity-50"
                alt="Map"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-black border border-cyan-100">
                  <MapPin size={14} className="text-cyan-500" />
                  {doctor.location}
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-cyan-600">
                  <Phone size={18} />
                </div>
                <span className="text-sm font-black text-[#0f2a44]" dir="ltr">{doctor.phone}</span>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-black text-[#0f2a44] mb-3 text-sm">إمكان العمل</h3>
              <div className="flex flex-wrap gap-2">
                {doctor.workPlaces.map((place) => (
                  <span key={place} className="bg-cyan-50 text-cyan-700 px-4 py-2 rounded-xl text-xs font-black border border-cyan-100">
                    {place}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* About Card */}
          <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-slate-100">
            <h3 className="font-black text-[#0f2a44] mb-3 text-lg">نبذة عن الطبيب</h3>
            <p className="text-slate-500 text-sm leading-relaxed font-bold">
              {doctor.about || "الدكتور طبيب متميز يجمع بين الخبرة الطويلة والمعرفة العلمية..."}
            </p>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-6">
          {/* Header Card with Stats */}
          <div className="bg-white rounded-[3rem] p-8 shadow-sm border border-slate-100 relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-center gap-8 border-b border-slate-50 pb-8">
              <div className="w-36 h-36 rounded-[3rem] overflow-hidden ring-8 ring-slate-50 shadow-xl shrink-0">
                <img
                  src={doctor.image || `https://i.pravatar.cc/150?u=${doctor.id}`}
                  className="w-full h-full object-cover"
                  alt={doctor.name}
                />
              </div>
              <div className="flex-1 text-center md:text-right">
                <h2 className="text-4xl font-black text-[#0f2a44]">د. {doctor.name}</h2>
                <p className="text-cyan-600 font-black text-lg mt-1">{doctor.specialty}</p>
                <div className="flex items-center justify-center md:justify-start gap-2 text-slate-400 text-sm mt-2 font-bold">
                  <MapPin size={14} />
                  <span>{doctor.location}</span>
                </div>

                <div className="mt-6 flex gap-3 justify-center md:justify-start">
                  {doctor.status === "pending" ? (
                    <>
                      <button className="bg-cyan-500 text-white px-12 py-3.5 rounded-2xl font-black shadow-lg shadow-cyan-100 hover:bg-cyan-600 transition-all active:scale-95">
                        قبول
                      </button>
                      <button className="bg-slate-100 text-slate-500 px-12 py-3.5 rounded-2xl font-black hover:bg-slate-200 transition-all">
                        رفض
                      </button>
                    </>
                  ) : (
                    <div className={`px-12 py-3.5 rounded-2xl font-black border ${
                      doctor.status === "accepted" 
                        ? "bg-emerald-50 text-emerald-600 border-emerald-100" 
                        : "bg-rose-50 text-rose-600 border-rose-100"
                    }`}>
                      {doctor.status === "accepted" ? "تم القبول" : "تم الرفض"}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Stats Row from Image */}
            <div className="grid grid-cols-3 gap-4 pt-8 text-center">
              <div>
                <p className="text-slate-400 text-[10px] font-black mb-1">مدة المعاينة</p>
                <p className="text-[#0f2a44] font-black">{doctor.consultationTime || "30 دقيقة"}</p>
              </div>
              <div className="border-x border-slate-100">
                <p className="text-slate-400 text-[10px] font-black mb-1">عدد المشاهدات</p>
                <p className="text-[#0f2a44] font-black">{doctor.views || "2.5k"}</p>
              </div>
              <div>
                <p className="text-slate-400 text-[10px] font-black mb-1">خبرة</p>
                <p className="text-[#0f2a44] font-black">{doctor.experience}</p>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-100 gap-10 px-8">
            {["الملف الشخصي", "منشورات", "معرض"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-black transition-all relative ${
                  activeTab === tab ? "text-cyan-600" : "text-slate-300 hover:text-slate-400"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div 
                    layoutId="tabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-cyan-500 rounded-full"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content Section */}
          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              {activeTab === "الملف الشخصي" && (
                <motion.div
                  key="info"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] p-8 border border-slate-100"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                      <Award className="text-cyan-500 mb-4" size={32} />
                      <h4 className="font-black text-[#0f2a44] mb-2">الشهادات والخبرات</h4>
                      <p className="text-slate-500 text-xs font-bold leading-relaxed">
                        حاصل على شهادة البورد العربي في التخصص، مع خبرة عملية في أرقى المستشفيات.
                      </p>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                      <Calendar className="text-cyan-500 mb-4" size={32} />
                      <h4 className="font-black text-[#0f2a44] mb-2">أوقات الدوام</h4>
                      <p className="text-slate-500 text-xs font-bold leading-relaxed">
                        يومياً من الساعة 10 صباحاً حتى 6 مساءً، عدا أيام الجمعة.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "منشورات" && (
                <motion.div
                  key="posts"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="grid grid-cols-1 gap-4"
                >
                  {/* Placeholder for Dynamic Posts */}
                  {[1, 2].map((i) => (
                    <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 flex gap-4">
                      <div className="w-12 h-12 bg-cyan-50 rounded-2xl flex items-center justify-center text-cyan-500 shrink-0">
                        <FileText size={24} />
                      </div>
                      <div>
                        <h4 className="font-black text-[#0f2a44] mb-1">أهمية الفحص الدوري للأسنان</h4>
                        <p className="text-slate-400 text-xs font-bold">تم النشر منذ 3 أيام • 1.2k مشاهدة</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === "معرض" && (
                <motion.div
                  key="gallery"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="grid grid-cols-2 md:grid-cols-3 gap-4"
                >
                  {/* Placeholder for Dynamic Gallery */}
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="aspect-square bg-slate-100 rounded-[2rem] border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden group">
                      <ImageIcon className="text-slate-200 group-hover:scale-110 transition-transform" size={40} />
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}