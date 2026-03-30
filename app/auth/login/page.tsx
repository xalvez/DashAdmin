"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, LogIn, Eye, EyeOff, ShieldCheck } from "lucide-react";

export default function Login() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      document.cookie = "auth=true; path=/";
      router.push("/dashboard");
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-[#f8fbff] p-4 lg:p-8"
      dir="rtl"
    >
      <div className="w-full max-w-5xl bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        {/* Right Side: Branding (Visible on Tablet/Desktop) */}
        <div className="hidden md:flex md:w-1/2 bg-[#0f2a44] p-12 flex-col justify-between text-white relative overflow-hidden">
          {/* Decorative Circles to match modern dashboard style */}
          <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-white/5 rounded-full" />
          <div className="absolute bottom-[-5%] right-[-5%] w-48 h-48 bg-cyan-500/10 rounded-full" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-8">
              <div className="p-2 bg-cyan-500 rounded-lg">
                <ShieldCheck size={24} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight">تاباباتي</h2>
            </div>
            <h1 className="text-4xl font-black leading-tight mb-4">
              إدارة الرعاية <br /> الطبية بكل سهولة.
            </h1>
            <p className="text-blue-100/70 text-lg max-w-xs">
              منصة متكاملة لإدارة الأطباء، المرضى، والمواعيد في مكان واحد.
            </p>
          </div>

          <div className="relative z-10 text-sm text-blue-100/50">
            © ٢٠٢٦ تاباباتي. جميع الحقوق محفوظة.
          </div>
        </div>

        {/* Left Side: Form */}
        <div className="w-full md:w-1/2 p-8 lg:p-16 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            <div className="mb-10">
              <h2 className="text-3xl font-black text-[#0f2a44] mb-2">
                مرحباً بعودتك
              </h2>
              <p className="text-gray-400 font-medium">
                الرجاء إدخال بيانات الاعتماد للوصول
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 mr-1">
                  البريد الإلكتروني
                </label>
                <div className="relative group">
                  <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-cyan-600 transition-colors w-5 h-5" />
                  <input
                    type="email"
                    placeholder="example@mail.com"
                    className="w-full pr-12 pl-4 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all outline-none text-gray-900 font-medium"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 mr-1">
                  كلمة المرور
                </label>
                <div className="relative group">
                  <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-cyan-600 transition-colors w-5 h-5" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="w-full pr-12 pl-12 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all outline-none text-gray-900 font-medium"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-600 transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 text-cyan-600 focus:ring-cyan-500"
                  />
                  <span className="text-sm font-bold text-gray-600">
                    تذكرني
                  </span>
                </label>
                <a
                  href="#"
                  className="text-sm font-bold text-cyan-600 hover:text-[#0f2a44] transition-colors"
                >
                  نسيت كلمة المرور؟
                </a>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#0f2a44] text-white py-4 rounded-2xl font-bold hover:bg-[#1a3a5a] active:scale-[0.98] transition-all disabled:opacity-70 flex items-center justify-center gap-3 shadow-lg shadow-blue-900/10 mt-4"
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span className="text-lg">دخول</span>
                    <LogIn size={20} />
                  </>
                )}
              </button>
            </form>

            <p className="text-center text-gray-500 mt-10 font-medium">
              ليس لديك حساب؟{" "}
              <a
                href="#"
                className="text-cyan-600 font-bold hover:underline underline-offset-4"
              >
                تواصل مع الإدارة
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
