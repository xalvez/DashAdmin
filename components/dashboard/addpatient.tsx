"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input"; // Ensure you ran: npx shadcn@latest add input
import { Button } from "@/components/ui/button";
import { Upload, MapPin } from "lucide-react";

export default function UserForm() {
  const [step, setStep] = useState(1);
  
  // Standard React Hook Form setup
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      firstName: "",
      fatherName: "",
      lastName: "",
      username: "",
      phone: ""
    }
  });

  const onSubmit = (data: any) => console.log("Final Data:", data);

  return (
    <div className="p-8 bg-white" dir="rtl">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        
        {step === 1 ? (
          <div className="space-y-6 animate-in fade-in duration-300">
            <header>
              <h2 className="text-[#14b8a6] text-2xl font-black mb-1">المعلومات الشخصيه</h2>
              <p className="text-gray-400 text-sm">أدخل معلوماتك الشخصية لتوثيق هويتك.</p>
            </header>

            <div className="grid grid-cols-2 gap-4">
              <Input 
                {...register("firstName", { required: true })} 
                placeholder="الاسم الأول" 
                className="rounded-xl border-[#14b8a6]/20 py-6" 
              />
              <Input 
                {...register("fatherName")} 
                placeholder="اسم الأب" 
                className="rounded-xl border-[#14b8a6]/20 py-6" 
              />
              <Input 
                {...register("lastName", { required: true })} 
                placeholder="الكنية" 
                className="col-span-2 rounded-xl border-[#14b8a6]/20 py-6" 
              />
            </div>

            <div className="h-32 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400">
              <MapPin size={24} />
              <span className="text-xs mt-1">حدد موقعك على الخريطه</span>
            </div>

            <Button 
              type="button" 
              onClick={() => setStep(2)} 
              className="w-full bg-[#14b8a6] hover:bg-[#0d9488] py-7 rounded-xl font-bold text-lg"
            >
              التالي
            </Button>
          </div>
        ) : (
          <div className="space-y-6 animate-in slide-in-from-left-4 duration-300">
            <h2 className="text-[#14b8a6] text-2xl font-black">معلومات التسجيل</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <Input 
                {...register("username", { required: true })} 
                placeholder="اسم المستخدم" 
                className="rounded-xl border-[#14b8a6]/20 py-6" 
              />
              <Input 
                {...register("phone")} 
                placeholder="رقم الموبايل" 
                className="rounded-xl border-[#14b8a6]/20 py-6" 
              />
            </div>

            <h2 className="text-[#14b8a6] text-2xl font-black mt-8">تأكيد الهوية</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="border-2 border-dashed border-gray-200 p-8 rounded-2xl flex flex-col items-center text-center gap-2 cursor-pointer hover:bg-gray-50">
                <Upload className="text-[#14b8a6]" />
                <span className="text-[10px] text-gray-500">تحميل ترخيص المزاولة</span>
              </div>
              <div className="border-2 border-dashed border-gray-200 p-8 rounded-2xl flex flex-col items-center text-center gap-2 cursor-pointer hover:bg-gray-50">
                <Upload className="text-[#14b8a6]" />
                <span className="text-[10px] text-gray-500">تحميل الشهادة</span>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setStep(1)} 
                className="flex-1 py-7 rounded-xl border-gray-200 text-gray-500 font-bold"
              >
                السابق
              </Button>
              <Button 
                type="submit" 
                className="flex-[2] bg-[#14b8a6] hover:bg-[#0d9488] py-7 rounded-xl font-bold text-lg"
              >
                حفظ المستخدم
              </Button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}