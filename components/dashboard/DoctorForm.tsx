"use client";
import dynamic from "next/dynamic";
import React, { useState, useMemo, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
  SelectSeparator,
} from "@/components/ui/select";
import { ArrowLeft, Eye, EyeOff, Lock, Smartphone, User } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import { FileUploadZone } from "./FileUploadZone";
import {
  CityType,
  LOCATIONS_MAP,
  PublicSpecType,
  SPECIALIZATIONS_MAP,
} from "./commonEnums";

const MapLocationPicker = dynamic(
  () => import("@/components/MapLocationPicker"),
  { ssr: false },
);

const ALLOWED_TYPES = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "application/pdf",
];

function getPasswordStrength(password: string) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
}

function PasswordStrengthBar({ password }: { password: string }) {
  const strength = useMemo(() => getPasswordStrength(password), [password]);
  const segments = 5;
  const getColor = (index: number) => {
    if (index >= strength) return "bg-border";
    if (strength <= 2) return "bg-red-500";
    if (strength <= 3) return "bg-yellow-400";
    return "bg-green-600";
  };
  const getLabel = () => {
    if (!password) return "";
    if (strength <= 2) return "ضعيفة";
    if (strength <= 4) return "متوسطة";
    return "قوية جداً";
  };
  if (!password) return null;
  return (
    <div className="space-y-1 mt-1">
      <div className="flex items-center justify-between text-[10px]">
        <span className="text-muted-foreground">قوة كلمة المرور</span>
        <span className="font-medium text-muted-foreground">{getLabel()}</span>
      </div>
      <div className="flex gap-1">
        {Array.from({ length: segments }).map((_, i) => (
          <div key={i} className={`h-1 flex-1 rounded-full ${getColor(i)}`} />
        ))}
      </div>
    </div>
  );
}

interface DoctorFormProps {
  onClose: () => void;
}

export function DoctorForm({ onClose }: DoctorFormProps) {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const [loading, setLoading] = useState(false);

  const [personalInfo, setPersonalInfo] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    gender: "",
    phone: "",
    password: "",
  });

  const [confirmPassword, setConfirmPassword] = useState("");

  const [clinicData, setClinicData] = useState({
    publicSpecialization: "" as PublicSpecType | "",
    privateSpecialization: "",
    city: "" as CityType | "",
    subcity: "",
  });

  const [doctorLocation, setDoctorLocation] = useState({
    doctorLat: "",
    doctorLng: "",
    doctorLocationName: "",
  });

  const licenseInputRef = useRef<HTMLInputElement>(null);
  const degreeInputRef = useRef<HTMLInputElement>(null);
  const [licenseFile, setLicenseFile] = useState<File | null>(null);
  const [degreeFile, setDegreeFile] = useState<File | null>(null);

  const nameRegex = /^[a-zA-Z\u0600-\u06FF\s]{2,}$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const ValidationMsg = ({
    isValid,
    text,
    show,
  }: {
    isValid: boolean;
    text: string;
    show: boolean;
  }) =>
    show ? (
      <span
        className={`text-xs mt-1 block font-medium ${isValid ? "text-green-600" : "text-red-500 animate-in fade-in"}`}
      >
        {text}
      </span>
    ) : null;

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 10) setPersonalInfo({ ...personalInfo, phone: value });
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowErrors(true);

    const isValid =
      nameRegex.test(personalInfo.firstName) &&
      nameRegex.test(personalInfo.middleName) &&
      nameRegex.test(personalInfo.lastName) &&
      personalInfo.gender &&
      personalInfo.phone.length === 10 &&
      passwordRegex.test(personalInfo.password) &&
      personalInfo.password === confirmPassword;

    if (isValid) {
      setStep(2);
      setShowErrors(false);
      window.scrollTo(0, 0);
    } else {
      toast.error("يرجى تصحيح الأخطاء في البيانات الشخصية");
    }
  };

  const isClinicInfoFormValid = () =>
    clinicData.publicSpecialization &&
    clinicData.privateSpecialization &&
    clinicData.city &&
    clinicData.subcity &&
    licenseFile &&
    degreeFile &&
    doctorLocation.doctorLat &&
    doctorLocation.doctorLng;

  const handleSubmitStep2 = async () => {
    if (!isClinicInfoFormValid()) {
      toast.error("يرجى ملء جميع الحقول وتحميل الملفات");
      return;
    }
    setLoading(true);
    const formData = new FormData();
    Object.entries(personalInfo).forEach(([key, val]) =>
      formData.append(key, val),
    );
    Object.entries(clinicData).forEach(([key, val]) =>
      formData.append(key, val),
    );
    formData.append("doctorLat", doctorLocation.doctorLat.toString());
    formData.append("doctorLng", doctorLocation.doctorLng.toString());
    if (licenseFile) formData.append("licenseFile", licenseFile);
    if (degreeFile) formData.append("degreeFile", degreeFile);

    try {
      const res = await axios.post(
        "http://192.168.1.129:3000/home/api/v1/doctors/register",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );
      if (res.status === 200 || res.status === 201) {
        toast.success("تم إرسال طلبك بنجاح!");
        onClose();
      }
    } catch (error: any) {
      console.log("💥 Server Error Response:", error.response?.data);
      toast.error(error.response?.data?.message || "حدث خطأ أثناء الإرسال");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto text-right bg-white rounded-xl shadow-lg p-6 space-y-6">
      {step === 1 && (
        <form onSubmit={handleStep1Submit} className="space-y-6">
          <h2 className="text-2xl font-bold text-primary">المعلومات الشخصية</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Input
                placeholder="الاسم الأول"
                value={personalInfo.firstName}
                onChange={(e) =>
                  setPersonalInfo({
                    ...personalInfo,
                    firstName: e.target.value,
                  })
                }
              />
              <ValidationMsg
                show={showErrors}
                isValid={nameRegex.test(personalInfo.firstName)}
                text="يجب أن يكون حرفين على الأقل وبدون أرقام"
              />
            </div>
            <div>
              <Input
                placeholder="اسم الأب"
                value={personalInfo.middleName}
                onChange={(e) =>
                  setPersonalInfo({
                    ...personalInfo,
                    middleName: e.target.value,
                  })
                }
              />
              <ValidationMsg
                show={showErrors}
                isValid={nameRegex.test(personalInfo.middleName)}
                text="يجب أن يكون حرفين على الأقل وبدون أرقام"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Input
                placeholder="الكنية"
                value={personalInfo.lastName}
                onChange={(e) =>
                  setPersonalInfo({ ...personalInfo, lastName: e.target.value })
                }
              />
              <ValidationMsg
                show={showErrors}
                isValid={nameRegex.test(personalInfo.lastName)}
                text="حرفين على الأقل وبدون أرقام"
              />
            </div>
            <div>
              <Select
                onValueChange={(v) =>
                  setPersonalInfo({ ...personalInfo, gender: v })
                }
                value={personalInfo.gender}
              >
                <SelectTrigger>
                  <SelectValue placeholder="الجنس" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">ذكر</SelectItem>
                  <SelectSeparator />
                  <SelectItem value="female">أنثى</SelectItem>
                </SelectContent>
              </Select>
              <ValidationMsg
                show={showErrors}
                isValid={!!personalInfo.gender}
                text="يرجى اختيار الجنس"
              />
            </div>
          </div>

          <div>
            <Input
              placeholder="رقم الهاتف"
              value={personalInfo.phone}
              onChange={handlePhoneChange}
            />
            <ValidationMsg
              show={showErrors}
              isValid={personalInfo.phone.length === 10}
              text="يجب إدخال 10 أرقام"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="كلمة المرور"
                value={personalInfo.password}
                onChange={(e) =>
                  setPersonalInfo({ ...personalInfo, password: e.target.value })
                }
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
              <PasswordStrengthBar password={personalInfo.password} />
            </div>
            <div>
              <Input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="تأكيد كلمة المرور"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
          </div>

          <Button type="submit" className="w-full bg-primary">
            التالي
          </Button>
        </form>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-primary">معلومات العيادة</h2>
          {/* Similar step 2 inputs: specialization, city, subcity, file uploads, map */}
          {/* ... map and file upload logic here ... */}

          <Button
            onClick={handleSubmitStep2}
            className="w-full bg-primary"
            disabled={loading}
          >
            {loading ? "جاري الإرسال..." : "إتمام التسجيل"}
          </Button>
        </div>
      )}
    </div>
  );
}
