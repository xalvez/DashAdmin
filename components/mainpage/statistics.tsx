"use client";

import { useEffect, useState } from "react";
import { Users, Calendar, Activity, TrendingUp, Loader2 } from "lucide-react";

export default function Statistics() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);

        const baseUrl = process.env.NEXT_PUBLIC_STATS_API_URL;
        const fullUrl = `${baseUrl}/admin/stats`;
        
        console.log("--- DEBUG START ---");
        console.log("Base URL from Env:", baseUrl);
        console.log("Full Request URL:", fullUrl);

        if (!baseUrl) {
          console.error("CRITICAL: NEXT_PUBLIC_STATS_API_URL is undefined!");
        }

        const token = localStorage.getItem("accessToken");
        console.log("Token exists:", !!token);

        const response = await fetch(fullUrl, {
          method: 'GET',
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        console.log("Response Status:", response.status);

        if (!response.ok) {
          throw new Error(`Error ${response.status}: Route not found or Server error`);
        }

        const result = await response.json();
        console.log("Final Data:", result);
        console.log("--- DEBUG END ---");

        setData(result);
      } catch (err: any) {
        console.error("Fetch Catch:", err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <div className="flex justify-center p-10"><Loader2 className="animate-spin" /></div>;
  if (error) return <div className="text-red-500 p-10 text-center">خطأ: {error} <br/> <small>Check console for URL debugging</small></div>;
  if (!data) return null;

  const stats = [
    {
      title: "إجمالي الأطباء",
      value: data.doctors.total,
      label: `تغير ${data.doctors.changePercentage}%`,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "hover:border-blue-600",
    },
    {
      title: "الأطباء المعتمدين",
      value: data.doctors.approved.total,
      label: `نسبة التغير: ${data.doctors.approved.changePercentage}%`,
      icon: Calendar,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "hover:border-purple-600",
    },
    {
      title: "المستخدمون",
      value: data.users.total,
      label: `زيادة ${data.users.changePercentage}%`,
      icon: Activity,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "hover:border-emerald-600",
    },
    {
      title: "الحجوزات",
      value: data.bookings.total,
      label: `منذ البداية (${data.bookings.changePercentage}%)`,
      icon: TrendingUp,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
      borderColor: "hover:border-amber-600",
    },
  ];

  return (
    <section className="w-full" dir="rtl">
      <h2 className="text-2xl font-bold mb-3 text-black">إحصائيات عامة</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {stats.map((stat, index) => (
          <div key={index} className={`relative overflow-hidden h-36 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-md ${stat.borderColor} group`}>
            <stat.icon size={100} strokeWidth={0.5} className={`absolute -left-4 -top-4 opacity-[0.05] transition-transform group-hover:scale-110 ${stat.color}`} />
            <div className="flex justify-between items-start relative z-10">
              <span className="text-xs font-bold text-gray-400 tracking-widest">{stat.title}</span>
              <div className={`p-2 rounded-xl ${stat.bgColor} ${stat.color}`}><stat.icon size={20} /></div>
            </div>
            <div className="relative z-10 mt-2">
              <h4 className="text-3xl text-black leading-none mb-1">{stat.value}</h4>
              <p className="text-[11px] text-gray-500 font-medium bg-gray-50 inline-block px-2 py-0.5 rounded-md">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}