// components/mainpage/GalleryView.tsx
import Image from "next/image";
import { Check, X } from "lucide-react";

const GALLERY_DATA = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=500&auto=format&fit=crop",
    doctorName: "د. مجدي أمين",
    doctorAvatar: "https://i.pravatar.cc/150?u=magdy",
    specialty: "اختصاص نسائية وتوليد",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=500&auto=format&fit=crop",
    doctorName: "د. سارة الأحمد",
    doctorAvatar: "https://i.pravatar.cc/150?u=sara",
    specialty: "أخصائية جراحة عامة",
  },
  // Add more items as needed...
];

export default function GalleryView() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
      {GALLERY_DATA.map((item) => (
        <div key={item.id} className="group flex flex-col gap-4">
          <div className="relative aspect-4/3 rounded-[2.5rem] overflow-hidden border-2 border-transparent group-hover:border-cyan-500 transition-all shadow-sm">
            <Image src={item.image} fill className="object-cover" alt="Gallery" />
          </div>
          <div className="flex items-center gap-3 px-2">
            <div className="relative w-10 h-10 shrink-0">
              <Image src={item.doctorAvatar} fill className="rounded-full object-cover" alt="Doc" />
            </div>
            <div className="text-right">
              <p className="font-black text-sm text-[#0f2a44]">{item.doctorName}</p>
              <p className="text-[10px] font-bold text-cyan-500">{item.specialty}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 bg-cyan-500 text-white py-2 rounded-xl text-xs font-bold hover:bg-cyan-600 transition-all">قبول</button>
            <button className="flex-1 bg-rose-500/10 text-rose-500 py-2 rounded-xl text-xs font-bold hover:bg-rose-500 hover:text-white transition-all">رفض</button>
          </div>
        </div>
      ))}
    </div>
  );
}