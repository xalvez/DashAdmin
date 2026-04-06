'use client';
import dynamic from 'next/dynamic';

const MapLocationPicker = dynamic(() => import('@/components/MapLocationPicker'), { ssr: false });
import React, { useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, User, Lock, Smartphone, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  CityType,
  LOCATIONS_MAP,
  PublicSpecType,
  SPECIALIZATIONS_MAP,
} from '@/components/auth/commonEnums';
import { toast } from 'sonner';
import axios from 'axios';
import { FileUploadZone } from '@/components/auth/FileUploadZone';

const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'];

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
    if (index >= strength) return 'bg-border';
    if (strength <= 2) return 'bg-destructive';
    if (strength <= 3) return 'bg-yellow-400';
    return 'bg-[#068E84]';
  };
  const getLabel = () => {
    if (!password) return '';
    if (strength <= 2) return 'ضعيفة';
    if (strength <= 4) return 'متوسطة';
    return 'قوية جداً';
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

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showErrors, setShowErrors] = useState(false); // حالة التحكم بظهور الأخطاء
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [doctorLocation, setDoctorLocation] = useState({
    doctorLat: '',
    doctorLng: '',
    doctorLocationName: '',
  });

  const [personalInfo, setPersonalInfo] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    gender: '',
    phone: '',
    password: '',
  });

  const nameRegex = /^[a-zA-Z\u0600-\u06FF\s]{2,}$/;

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const ValidationMsg = ({
    isValid,
    text,
    show,
  }: {
    isValid: boolean;
    text: string;
    show: boolean;
  }) => {
    if (!show) return null;
    return (
      <span
        className={`text-xs mt-1 block font-medium ${isValid ? 'text-[#068E84]' : 'text-red-500 animate-in fade-in'}`}
      >
        {text} {isValid ? '✓' : ''}
      </span>
    );
  };

  const handlePersonalInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowErrors(true); // أظهر الأخطاء فور الضغط

    const isPersonalInfoValid =
      nameRegex.test(personalInfo.firstName) &&
      nameRegex.test(personalInfo.lastName) &&
      personalInfo.phone.length === 10 &&
      passwordRegex.test(personalInfo.password) &&
      personalInfo.password === confirmPassword;

    if (isPersonalInfoValid) {
      setStep(2);
      setShowErrors(false); // ريست للأخطاء للخطوة القادمة
      window.scrollTo(0, 0); // تجربة مستخدم أفضل
    } else {
      toast.error('يرجى تصحيح الأخطاء في البيانات الشخصية');
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 10) {
      setPersonalInfo({ ...personalInfo, phone: value });
    }
  };

  const [clinicData, setClinicData] = useState({
    publicSpecialization: '' as PublicSpecType | '',
    privateSpecialization: '',
    city: '' as CityType | '',
    subcity: '',
  });

  const licenseInputRef = useRef<HTMLInputElement>(null);
  const degreeInputRef = useRef<HTMLInputElement>(null);
  const [licenseFile, setLicenseFile] = useState<File | null>(null);
  const [degreeFile, setDegreeFile] = useState<File | null>(null);
  const [showClinicInfoErrors, setShowClinicInfoErrors] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePublicSpecChange = (value: string) => {
    setClinicData({
      ...clinicData,
      publicSpecialization: value as PublicSpecType,
      privateSpecialization: '',
    });
  };

  const handleCityChange = (value: string) => {
    setClinicData({
      ...clinicData,
      city: value as CityType,
      subcity: '',
    });
  };

  const isClinicInfoFormValid = () => {
    return (
      clinicData.publicSpecialization !== '' &&
      clinicData.privateSpecialization !== '' &&
      clinicData.city !== '' &&
      clinicData.subcity !== '' &&
      licenseFile &&
      degreeFile &&
      doctorLocation.doctorLat &&
      doctorLocation.doctorLng
    );
  };

  const handleClinicInfoSubmit = async () => {
    if (!isClinicInfoFormValid()) {
      setShowClinicInfoErrors(true);
      toast.error('يرجى ملء جميع الحقول وتحميل الملفات');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('firstName', personalInfo.firstName);
    formData.append('middleName', personalInfo.middleName);
    formData.append('lastName', personalInfo.lastName);
    formData.append('gender', personalInfo.gender);
    formData.append('phone', personalInfo.phone);
    formData.append('password', personalInfo.password);
    formData.append('publicSpecialization', clinicData.publicSpecialization);
    formData.append('privateSpecialization', clinicData.privateSpecialization);
    formData.append('city', clinicData.city);
    formData.append('subcity', clinicData.subcity);
    if (
      licenseFile?.type === 'image/png' ||
      licenseFile?.type === 'image/jpeg' ||
      licenseFile?.type === 'image/jpg'
    ) {
      formData.append('licenseImage', licenseFile!);
    } else {
      formData.append('licenseDocument', licenseFile!);
    }

    if (
      degreeFile?.type === 'image/png' ||
      degreeFile?.type === 'image/jpeg' ||
      degreeFile?.type === 'image/jpg'
    ) {
      formData.append('certificateImage', degreeFile!);
    } else {
      formData.append('certificateDocument', degreeFile!);
    }

    formData.append('doctorLat', doctorLocation.doctorLat.toString());
    formData.append('doctorLng', doctorLocation.doctorLng.toString());

    console.log('Submitting form with data:', formData.get('doctorLat'));
    console.log('Submitting form with data:', formData.get('doctorLng'));

    try {
      const response = await axios.post(
        // `${process.env.NEXT_PUBLIC_API_URL}/doctors/register`,
        'http://192.168.1.129:3000/home/api/v1/doctors/register',
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        },
      );
      if (response.status === 200 || response.status === 201) {
        toast.success('تم إرسال طلبك بنجاح!');
        setTimeout(() => {
          window.location.href = '/auth/login';
        }, 2500);
      }
    } catch (error: any) {
      // هذا سيخبرك بالضبط أي حقل ناقص أو خاطئ
      console.log('💥 Server Error Response:', error.response?.data);

      const message =
        error.response?.status === 409 ? 'هذا الهاتف مسجل بالفعل' : 'حدث خطأ أثناء الرفع';
      toast.error('فشل التسجيل', { description: message });
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFile: (file: File | null) => void,
  ) => {
    const file = e.target.files?.[0];
    if (file && ALLOWED_TYPES.includes(file.type)) {
      setFile(file);
    } else if (file) {
      toast.error('ملف غير مدعوم');
    }
  };

  const SelectError = ({ visible }: { visible: boolean }) =>
    visible ? (
      <span className="text-red-500 text-[10px] absolute -bottom-5 right-2 animate-in fade-in">
        يرجى الاختيار
      </span>
    ) : null;

  return (
    <div>
      {step === 1 && (
        <div className="relative w-full max-w-xl mx-auto text-right">
          <div className="flex justify-end mb-6">
            <Link
              href="/auth/login"
              className="flex items-center text-primary font-bold hover:gap-2 transition-all group"
            >
              <span className="hidden md:block"> العودة لتسجيل الدخول</span>
              <ArrowLeft className="h-5 w-5 ml-1 transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>
          <h1 className="text-primary text-xl sm:text-3xl font-bold mb-6">المعلومات الشخصية</h1>

          <form onSubmit={handlePersonalInfoSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Input
                  placeholder="الاسم الأول"
                  value={personalInfo.firstName}
                  className={`h-14 border-primary rounded-xl ${showErrors && !nameRegex.test(personalInfo.firstName) ? 'border-red-500 bg-red-50/30 animate-shake' : ''}`}
                  onChange={(e) =>
                    setPersonalInfo({
                      ...personalInfo,
                      firstName: e.target.value,
                    })
                  }
                />
                <ValidationMsg
                  show={showErrors || !!personalInfo.firstName}
                  isValid={nameRegex.test(personalInfo.firstName)}
                  text={
                    nameRegex.test(personalInfo.firstName)
                      ? ''
                      : 'يجب أن يكون حرفين على الأقل وبدون أرقام'
                  }
                />
              </div>
              <div>
                <Input
                  placeholder="اسم الأب"
                  value={personalInfo.middleName}
                  className={`h-14 border-primary rounded-xl ${showErrors && !nameRegex.test(personalInfo.middleName) ? 'border-red-500 bg-red-50/30 animate-shake' : ''}`}
                  onChange={(e) =>
                    setPersonalInfo({
                      ...personalInfo,
                      middleName: e.target.value,
                    })
                  }
                />
                <ValidationMsg
                  show={showErrors || !!personalInfo.middleName}
                  isValid={nameRegex.test(personalInfo.middleName)}
                  text={
                    nameRegex.test(personalInfo.middleName)
                      ? ''
                      : 'يجب أن يكون حرفين على الأقل وبدون أرقام'
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              <div className="flex flex-col">
                <Input
                  placeholder="الكنية"
                  value={personalInfo.lastName}
                  className={`h-14 border-primary rounded-xl ${showErrors && !nameRegex.test(personalInfo.lastName) ? 'border-red-500 bg-red-50/30 animate-shake' : ''}`}
                  onChange={(e) =>
                    setPersonalInfo({
                      ...personalInfo,
                      lastName: e.target.value,
                    })
                  }
                />
                <div className="min-h-[20px]">
                  <ValidationMsg
                    show={showErrors || !!personalInfo.lastName}
                    isValid={nameRegex.test(personalInfo.lastName)}
                    text={
                      nameRegex.test(personalInfo.lastName) ? '' : 'حرفين على الأقل وبدون أرقام'
                    }
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <div className="relative">
                  <Select
                    onValueChange={(v) => setPersonalInfo({ ...personalInfo, gender: v })}
                    value={personalInfo.gender}
                  >
                    <SelectTrigger
                      className={`h-14 rounded-xl border-primary pr-12 pl-4 text-lg text-right outline-none focus:ring-2 focus:ring-[#068E84]/20 [&>span]:w-full [&>span]:text-right
          ${showErrors && !personalInfo.gender ? 'border-red-500 bg-red-50/30 animate-shake' : ''}`}
                    >
                      <User className="absolute right-4  h-6 w-6 text-primary" />

                      <SelectValue placeholder="الجنس" />
                    </SelectTrigger>

                    <SelectContent className="text-right" align="end">
                      <SelectItem
                        value="male"
                        className="py-3 pr-4 text-right flex flex-row-reverse justify-between cursor-pointer"
                      >
                        ذكر
                      </SelectItem>
                      <SelectSeparator className="h-[1px] my-1 bg-slate-100" />
                      <SelectItem
                        value="female"
                        className="py-3 pr-4 text-right flex flex-row-reverse justify-between cursor-pointer"
                      >
                        أنثى
                      </SelectItem>
                    </SelectContent>
                  </Select>

                  {/* رسالة الخطأ */}
                  <div className="min-h-[20px]">
                    <ValidationMsg
                      show={showErrors && !personalInfo.gender}
                      isValid={false}
                      text="يرجى اختيار الجنس"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-primary text-xl sm:text-3xl font-bold mb-6">معلومات التسجيل</h2>
              <div className="space-y-1">
                <div className="relative h-14">
                  <Input
                    type="text"
                    value={personalInfo.phone}
                    placeholder="رقم الموبايل : 09xxxxxxxx"
                    className={`h-14 border-primary rounded-xl text-right pe-12 ps-12 ${showErrors && (personalInfo.phone.length !== 10 || !personalInfo.phone.startsWith('09')) ? 'border-red-500 bg-red-50/30 animate-shake' : ''}`}
                    onChange={handlePhoneChange}
                  />
                  <Smartphone className="absolute text-primary start-4 top-1/2 -translate-y-1/2 h-6 w-6" />
                </div>
                <ValidationMsg
                  show={showErrors || !!personalInfo.phone}
                  isValid={personalInfo.phone.length === 10 && personalInfo.phone.startsWith('09')}
                  text={
                    personalInfo.phone.length === 10 && personalInfo.phone.startsWith('09')
                      ? ''
                      : 'يجب إدخال 10 أرقام ويبدأ بـ 09'
                  }
                />
              </div>

              <div className="space-y-1">
                <div className="relative h-14">
                  <Input
                    value={personalInfo.password}
                    type={showPassword ? 'text' : 'password'}
                    placeholder="كلمة المرور"
                    className={`h-14 border-primary rounded-xl pe-12 ps-12 text-right ${showErrors && !passwordRegex.test(personalInfo.password) ? 'border-red-500 bg-red-50/30 animate-shake' : ''}`}
                    onChange={(e) =>
                      setPersonalInfo({
                        ...personalInfo,
                        password: e.target.value,
                      })
                    }
                  />
                  <Lock className="absolute start-4 top-1/2 h-6 w-6 -translate-y-1/2 text-primary" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute text-primary end-4 top-1/2 -translate-y-1/2 "
                  >
                    {showPassword ? <EyeOff className="h-6 w-6" /> : <Eye className="h-6 w-6" />}
                  </button>
                </div>
                <ValidationMsg
                  show={showErrors || !!personalInfo.password}
                  isValid={passwordRegex.test(personalInfo.password)}
                  text={
                    passwordRegex.test(personalInfo.password)
                      ? 'كلمة مرور قوية'
                      : 'تحتاج 8 رموز متنوعة (A,a,1,@)'
                  }
                />
                <PasswordStrengthBar password={personalInfo.password} />
              </div>

              <div className="space-y-1">
                <div className="relative h-14">
                  <Input
                    value={confirmPassword}
                    type={showConfirmPassword ? 'text' : 'password'}
                    disabled={!passwordRegex.test(personalInfo.password)}
                    placeholder="تأكيد كلمة المرور"
                    className={`h-full border-primary rounded-xl pe-12 ps-12 text-right ${showErrors && confirmPassword !== personalInfo.password ? 'border-red-500 bg-red-50/30 animate-shake' : ''}`}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <Lock className="absolute text-primary start-4 top-1/2 -translate-y-1/2 h-6 w-6" />
                  <button
                    type="button"
                    disabled={!passwordRegex.test(personalInfo.password)}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute text-primary end-4 top-1/2 -translate-y-1/2 "
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-6 w-6" />
                    ) : (
                      <Eye className="h-6 w-6" />
                    )}
                  </button>
                </div>
                <ValidationMsg
                  show={showErrors || !!confirmPassword}
                  isValid={
                    confirmPassword === personalInfo.password && confirmPassword.length !== 0
                  }
                  text={
                    confirmPassword.length === 0
                      ? ''
                      : confirmPassword === personalInfo.password
                        ? 'كلمات المرور متطابقة'
                        : 'كلمات المرور غير متطابقة'
                  }
                />
              </div>
            </div>
            <div className=" text-right justify-start pt-4 ">
              <Button
                type="submit"
                className="py-6 px-6 bg-primary w-1/2 hover:bg-primary-hover text-white text-xl items-center rounded-md shadow-lg transition-all duration-300  active:scale-95 disabled:opacity-50"
              >
                التالي
              </Button>
            </div>
          </form>
        </div>
      )}
      {step === 2 && (
        <div className="relative w-full max-w-xl mx-auto text-right animate-in fade-in duration-500 pb-10">
          <input
            type="file"
            ref={licenseInputRef}
            className="hidden"
            onChange={(e) => handleFileChange(e, setLicenseFile)}
            accept="image/png, image/jpeg, image/jpg, application/pdf"
          />
          <input
            type="file"
            ref={degreeInputRef}
            className="hidden"
            onChange={(e) => handleFileChange(e, setDegreeFile)}
            accept="image/png, image/jpeg, image/jpg, application/pdf"
          />

          <div className="relative mb-4 pt-4">
            <div className="absolute -top-4 left-0 mb-4">
              <Button
                hidden
                className="absolute left-0 bg-white hover:bg-white text-white justify-end font-bold rounded-full transition-transform active:scale-95"
                onClick={() => {
                  setStep(1);
                }}
              >
                <div className="flex items-center mb-4  text-primary font-bold text-lg gap-2 hover:gap-4  group">
                  <p className="hidden md:block">المعلومات الشخصية</p>
                  <ArrowLeft className="h-7 w-7 text-primary transition-transform group-hover:-translate-x-1" />
                </div>
              </Button>
            </div>
            <h1 className="text-primary text-2xl sm:text-4xl font-bold mb-4 ">معلومات العيادة</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-8">
              {/* 1. الاختصاص العام */}
              <div className="relative">
                <Select
                  onValueChange={handlePublicSpecChange}
                  value={clinicData.publicSpecialization}
                >
                  <SelectTrigger
                    className={`h-14 rounded-xl border-primary px-4 z-20 text-lg outline-none focus:ring-2 focus:ring-[#068E84]/20 
       ${!clinicData.publicSpecialization && showClinicInfoErrors ? 'border-red-500 bg-red-50/30' : ''} 
        [&>span]:w-full [&>span]:text-right`}
                  >
                    <SelectValue placeholder="الاختصاص العام" className="text-right w-full" />
                    {/* يمكنك وضع أيقونة أو نص إضافي هنا إذا رغبت، أو تركه فارغًا */}
                  </SelectTrigger>
                  <SelectContent className="text-right z-[2000]" align="end">
                    {Object.keys(SPECIALIZATIONS_MAP).map((spec, index, array) => (
                      <React.Fragment key={spec}>
                        <SelectItem
                          value={spec}
                          // pr-4 للبعد عن اليمين، و text-right لمحاذاة النص، و flex-row-reverse لوضع علامة الصح يساراً
                          className="py-3 pr-4 pl-10 text-right flex flex-row-reverse justify-between items-center cursor-pointer focus:bg-[#068E84]/10 hover:bg-gray-50 transition-colors"
                        >
                          {spec.replace('_', ' ')}
                        </SelectItem>
                        {index < array.length - 1 && (
                          <SelectSeparator className="h-[1px] my-1 bg-slate-100" />
                        )}
                      </React.Fragment>
                    ))}
                  </SelectContent>
                </Select>
                <SelectError visible={!clinicData.publicSpecialization && showClinicInfoErrors} />
              </div>

              {/* 2. التخصص الفرعي */}
              <div className="relative">
                <Select
                  onValueChange={(v) => setClinicData({ ...clinicData, privateSpecialization: v })}
                  value={clinicData.privateSpecialization}
                  disabled={!clinicData.publicSpecialization}
                >
                  <SelectTrigger
                    className={`h-14 rounded-xl border-primary px-4 text-lg outline-none focus:ring-2 focus:ring-[#068E84]/20 
       ${!clinicData.publicSpecialization && showClinicInfoErrors ? 'border-red-500 bg-red-50/30' : ''} 
        [&>span]:w-full [&>span]:text-right`}
                  >
                    <SelectValue placeholder="التخصص" className="text-right w-full" />
                  </SelectTrigger>
                  <SelectContent className="text-right z-[2000]" align="end">
                    {clinicData.publicSpecialization &&
                      SPECIALIZATIONS_MAP[clinicData.publicSpecialization as PublicSpecType].map(
                        (sub, index, array) => (
                          <React.Fragment key={sub.value}>
                            <SelectItem
                              value={sub.value}
                              className="py-3 pr-4 pl-10 text-right flex flex-row-reverse justify-between items-center cursor-pointer focus:bg-[#068E84]/10 hover:bg-gray-50 transition-colors"
                            >
                              {sub.label}
                            </SelectItem>
                            {index < array.length - 1 && (
                              <SelectSeparator className="h-[1px] my-1 bg-slate-100" />
                            )}
                          </React.Fragment>
                        ),
                      )}
                  </SelectContent>
                </Select>
                <SelectError visible={!clinicData.privateSpecialization && showClinicInfoErrors} />
              </div>

              {/* 3. المحافظة */}
              <div className="relative">
                <Select onValueChange={handleCityChange} value={clinicData.city}>
                  <SelectTrigger
                    className={`h-14 rounded-xl border-primary px-4 text-lg outline-none focus:ring-2 focus:ring-[#068E84]/20 
          ${!clinicData.publicSpecialization && showClinicInfoErrors ? 'border-red-500 bg-red-50/30' : ''} 
            [&>span]:w-full [&>span]:text-right`}
                  >
                    <SelectValue placeholder="المحافظة" className="text-right w-full" />
                  </SelectTrigger>
                  <SelectContent className="text-right z-[2000]" align="end">
                    {Object.keys(LOCATIONS_MAP).map((city, index, array) => (
                      <React.Fragment key={city}>
                        <SelectItem
                          value={city}
                          className="py-3 pr-4 pl-10 text-right flex flex-row-reverse justify-between items-center cursor-pointer focus:bg-[#068E84]/10 hover:bg-gray-50 transition-colors"
                        >
                          {city}
                        </SelectItem>
                        {index < array.length - 1 && (
                          <SelectSeparator className="h-[1px] my-1 bg-slate-100" />
                        )}
                      </React.Fragment>
                    ))}
                  </SelectContent>
                </Select>
                <SelectError visible={!clinicData.city && showClinicInfoErrors} />
              </div>

              {/* 4. المنطقة */}
              <div className="relative">
                <Select
                  onValueChange={(v) => setClinicData({ ...clinicData, subcity: v })}
                  value={clinicData.subcity}
                  disabled={!clinicData.city}
                >
                  <SelectTrigger
                    className={`h-14 rounded-xl border-primary px-4 text-lg outline-none focus:ring-2 focus:ring-[#068E84]/20 
            ${!clinicData.publicSpecialization && showClinicInfoErrors ? 'border-red-500 bg-red-50/30' : ''} 
              [&>span]:w-full [&>span]:text-right`}
                  >
                    <SelectValue placeholder="المنطقة" className="text-right w-full" />
                  </SelectTrigger>
                  <SelectContent className="text-right z-[2000]" align="end">
                    {clinicData.city &&
                      LOCATIONS_MAP[clinicData.city as CityType].map((area, index, array) => (
                        <React.Fragment key={area}>
                          <SelectItem
                            value={area}
                            className="py-3 pr-4 pl-10 text-right flex flex-row-reverse justify-between items-center cursor-pointer focus:bg-[#068E84]/10 hover:bg-gray-50 transition-colors"
                          >
                            {area}
                          </SelectItem>
                          {index < array.length - 1 && (
                            <SelectSeparator className="h-[1px] my-1 bg-slate-100" />
                          )}
                        </React.Fragment>
                      ))}
                  </SelectContent>
                </Select>
                <SelectError visible={!clinicData.subcity && showClinicInfoErrors} />
              </div>
            </div>
          </div>

          <div className="map-wrapper relative w-full h-[400px]">
            <h2 className="text-primary text-2xl sm:text-3xl font-bold mb-4">موقع العيادة</h2>

            <MapLocationPicker
              onLocationChange={(loc: any) => {
                setDoctorLocation({
                  doctorLat: loc.lat,
                  doctorLng: loc.lng,
                  doctorLocationName: loc.name,
                });
              }}
            />
          </div>
          <div className="mt-10">
            <h2 className="text-primary text-2xl sm:text-4xl font-bold tracking-tight">
              تأكيد الهوية
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              يرجى تحميل صورة واضحة لإتمام عملية التحقق
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <FileUploadZone
                label="حمل صور او ملف لترخيص مزاولة المهنة"
                file={licenseFile}
                showErrors={showClinicInfoErrors}
                allowedTypes={ALLOWED_TYPES}
                onFileSelect={(file) => setLicenseFile(file)}
              />

              <FileUploadZone
                label="حمل صور او ملف للشهادة الجامعية"
                file={degreeFile}
                showErrors={showClinicInfoErrors}
                allowedTypes={ALLOWED_TYPES}
                onFileSelect={(file) => setDegreeFile(file)}
              />
            </div>

            <div className="relative w-full flex  py-4">
              <Button
                onClick={handleClinicInfoSubmit}
                disabled={loading}
                className="py-6 px-6 bg-primary w-1/2 hover:bg-primary-hover text-white text-xl items-center rounded-md shadow-lg transition-all duration-300  active:scale-95 disabled:opacity-50"
              >
                {loading ? 'جاري الإرسال...' : 'إتمام التسجيل'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
