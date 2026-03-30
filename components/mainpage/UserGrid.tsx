// components/dashboard/UserGrid.tsx
import { Award, ExternalLink, UserPlus } from "lucide-react";

export default function UserGrid() {
  const users = [1, 2, 3, 4, 5];

  // We use a consistent aspect ratio and min-height to ensure all cards match
  const cardStyles =
    "group relative bg-white p-7 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-cyan-500 transition-all duration-500 ease-out flex flex-col justify-between min-h-[340px] w-full";

  return (
    <section className="w-full">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-[#0f2a44]">المستخدمين الجدد</h3>
        <button className="text-sm font-medium text-slate-400 hover:text-cyan-600 transition-colors">
          عرض الكل
        </button>
      </div>

      {/* Responsive grid: 1 col on mobile, 2 on tablet, 3 on laptop, 4 on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 w-full">
        {users.map((i) => (
          <div key={i} className={cardStyles}>
            {/* Header: Profile Info */}
            <div className="flex items-start gap-4">
              <div className="relative">
                <img
                  src={`https://i.pravatar.cc/150?u=${i}`}
                  className="w-16 h-16 rounded-2xl object-cover ring-4 ring-slate-50"
                  alt="User"
                />
                <div className="absolute -bottom-1 -right-1 bg-cyan-500 text-white p-1 rounded-lg border-2 border-white shadow-sm">
                  <Award size={14} strokeWidth={2.5} />
                </div>
              </div>
              <div>
                <p className="font-bold text-lg text-[#0f2a44] leading-tight">
                  جوسلين دندور
                </p>
                <p className="text-xs font-semibold text-slate-400 mt-1">
                  ٧ سنين من الخبرة
                </p>
                <span className="mt-2 inline-block px-2 py-0.5 bg-cyan-50 text-cyan-600 text-[10px] font-bold rounded-md">
                  أنف أذن حنجرة
                </span>
              </div>
            </div>

            {/* Progress Section */}
            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  اكتمال الملف الشخصي
                </p>
                <span className="text-xs font-bold text-[#0f2a44]">٨٠٪</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-cyan-500 h-full rounded-full transition-all duration-1000 group-hover:bg-[#0f2a44]"
                  style={{ width: "80%" }}
                />
              </div>
            </div>

            {/* Action Button */}
            <button className="w-full bg-[#0f2a44] text-white py-3.5 rounded-2xl  cursor-pointer text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-95 hover:bg-cyan-600 shadow-md shadow-blue-900/10">
              <ExternalLink size={14} />
              زيارة الملف الشخصي
            </button>
          </div>
        ))}

        {/* Add User Card - Forced to same width/height via cardStyles */}
        <button
          className={`${cardStyles} border-2 border-dashed  cursor-pointer border-slate-200 bg-slate-50/30 hover:bg-cyan-50/30 items-center justify-center gap-4`}
        >
          <div className="p-5 bg-white rounded-2xl shadow-sm text-slate-400 group-hover:text-cyan-500 group-hover:scale-110 transition-all duration-300">
            <UserPlus size={32} strokeWidth={2} />
          </div>
          <span className="font-bold text-sm text-slate-500 group-hover:text-[#0f2a44]">
            اضافة مستخدم جديد
          </span>
        </button>
      </div>
    </section>
  );
}
