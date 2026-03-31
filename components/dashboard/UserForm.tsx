import { useState } from "react";
import { X, MapPin, Upload, User, Phone, Lock } from "lucide-react";

// The "?" means this prop is no longer mandatory
export default function UserForm({ onClose }: { onClose?: () => void }) {
  const [step, setStep] = useState(1);
  // ... rest of your code

  return (
    <div className="bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl overflow-hidden relative">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 left-6 text-gray-400 hover:text-black"
      >
        <X size={24} />
      </button>

      <div className="p-10">
        {step === 1 ? (
          <StepOne onNext={() => setStep(2)} />
        ) : (
          <StepTwo onBack={() => setStep(1)} />
        )}

        {/* Progress Indicator */}
        <div className="mt-8 flex gap-2">
          <div
            className={`h-2 w-8 rounded-full transition-all ${step === 1 ? "bg-teal-500" : "bg-gray-200"}`}
          />
          <div
            className={`h-2 w-8 rounded-full transition-all ${step === 2 ? "bg-teal-500" : "bg-gray-200"}`}
          />
        </div>
      </div>
    </div>
  );
}

// --- STEP 1: Personal & Clinic Info ---
function StepOne({ onNext }: { onNext: () => void }) {
  return (
    <div className="space-y-6 text-right" dir="rtl">
      <header>
        <h2 className="text-teal-500 text-2xl font-black mb-2">
          المعلومات الشخصيه
        </h2>
        <p className="text-gray-400 text-sm">
          مرحباً! قبل البدء، يرجى إدخال معلوماتك الشخصية.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <input className="input-field" placeholder="الاسم الأول" />
        <input className="input-field" placeholder="اسم الأب" />
        <input className="input-field col-span-2" placeholder="الكنية" />
      </div>

      <h2 className="text-teal-500 text-2xl font-black pt-4">
        معلومات العيادة
      </h2>
      <div className="space-y-4">
        <input className="input-field w-full" placeholder="الاختصاص العام" />
        <input className="input-field w-full" placeholder="التخصص" />
        <div className="bg-gray-100 h-32 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-200">
          <p className="text-gray-400 text-xs">
            خريطة الموقع (Google Maps Placeholder)
          </p>
        </div>
      </div>

      <button
        onClick={onNext}
        className="w-full bg-teal-500 text-white py-4 rounded-xl font-bold mt-4"
      >
        التالي
      </button>
    </div>
  );
}

// --- STEP 2: Registration & ID Verification ---
function StepTwo({ onBack }: { onBack: () => void }) {
  return (
    <div className="space-y-6 text-right" dir="rtl">
      <h2 className="text-teal-500 text-2xl font-black">معلومات التسجيل</h2>

      <div className="space-y-4">
        <div className="flex gap-4">
          <input className="input-field flex-1" placeholder="اسم المستخدم" />
          <input className="input-field flex-1" placeholder="رقم الموبايل" />
        </div>
        <input
          className="input-field w-full"
          type="password"
          placeholder="كلمة المرور"
        />
        <input
          className="input-field w-full"
          type="password"
          placeholder="تحقق من كلمة المرور"
        />
      </div>

      <h2 className="text-teal-500 text-2xl font-black pt-4">تأكيد الهوية</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="border-2 border-dashed border-gray-200 p-6 rounded-2xl flex flex-col items-center gap-2 cursor-pointer hover:bg-gray-50">
          <Upload className="text-teal-500" />
          <span className="text-xs text-gray-500 text-center">
            حمل صور او ملف لترخيص مزاولة المهنة
          </span>
        </div>
        <div className="border-2 border-dashed border-gray-200 p-6 rounded-2xl flex flex-col items-center gap-2 cursor-pointer hover:bg-gray-50">
          <Upload className="text-teal-500" />
          <span className="text-xs text-gray-500 text-center">
            حمل صور او ملف للشهادة
          </span>
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <button
          onClick={onBack}
          className="flex-1 bg-gray-100 text-gray-600 py-4 rounded-xl font-bold"
        >
          السابق
        </button>
        <button className="flex-[2] bg-teal-500 text-white py-4 rounded-xl font-bold">
          حفظ المستخدم
        </button>
      </div>
    </div>
  );
}
