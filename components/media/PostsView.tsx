import Image from "next/image";
import { Check, X } from "lucide-react";

export default function PostsView() {
  const POST_DATA = [
    {
      id: 1,
      doctorName: "د. مجدي أمين جرجير",
      doctorAvatar: "https://i.pravatar.cc/150?u=1",
      content: "ما هي العوامل التي تزيد احتمالات الإصابة بآلام أسفل الظهر؟",
      postImage:
        "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800",
    },
    {
      id: 2,
      doctorName: "د. سارة الأحمد",
      doctorAvatar: "https://i.pravatar.cc/150?u=2",
      content: "أهمية الفحص الدوري للكشف المبكر عن أمراض القلب.",
    },
    {
      id: 3,
      doctorName: "د. علي منصور",
      doctorAvatar: "https://i.pravatar.cc/150?u=3",
      content: "نصائح للحفاظ على صحة الطفل خلال فصل الشتاء.",
      postImage:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800",
    },
    {
      id: 4,
      doctorName: "د. ليلى حسن",
      doctorAvatar: "https://i.pravatar.cc/150?u=4",
      content: "كيفية التعامل مع ضغوط العمل وتأثيرها على الصحة النفسية.",
    },
    {
      id: 5,
      doctorName: "د. يوسف رضا",
      doctorAvatar: "https://i.pravatar.cc/150?u=5",
      content: "تمارين رياضية بسيطة يمكن القيام بها في المكتب.",
      postImage:
        "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=800",
    },
  ];

  return (
    <div className="p-6 flex flex-col gap-6 bg-slate-50/30">
      <h3 className="text-sm font-black text-gray-800 mb-2 text-right">
        اليوم
      </h3>
      {POST_DATA.map((post) => (
        <div
          key={post.id}
          className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm flex flex-row-reverse"
        >
          {/* Content Section (Right side in RTL) */}
          <div className="flex-1 flex flex-col">
            <div className="p-4 flex items-center justify-end gap-3">
              <h4 className="font-bold text-gray-800 text-sm">
                {post.doctorName}
              </h4>
              <div className="relative w-10 h-10 rounded-full overflow-hidden border">
                <Image
                  src={post.doctorAvatar}
                  alt="Doctor"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="px-6 pb-4">
              <p className="text-gray-500 text-sm text-right leading-relaxed font-medium">
                {post.content}
              </p>
            </div>

            {post.postImage && (
              <div className="relative w-full aspect-21/9 bg-cyan-50 border-t border-gray-100">
                <Image
                  src={post.postImage}
                  alt="Post Visual"
                  fill
                  className="object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-cyan-500/10 mix-blend-multiply" />
              </div>
            )}
          </div>

          {/* Action Buttons Section (Left side in RTL) */}
          <div className="w-32 flex flex-col gap-2 p-3 bg-slate-50/50 border-l border-gray-100 justify-center">
            <button className="w-full bg-cyan-500 text-white py-2 rounded-lg text-xs font-bold hover:bg-cyan-600 transition-colors flex items-center justify-center gap-1">
              <Check size={14} /> قبول
            </button>
            <button className="w-full bg-white text-rose-500 border border-rose-100 py-2 rounded-lg text-xs font-bold hover:bg-rose-50 transition-colors flex items-center justify-center gap-1">
              <X size={14} /> رفض
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
