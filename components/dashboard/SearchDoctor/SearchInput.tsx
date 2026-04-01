// components/dashboard/SearchInput.tsx
"use client";

import { Search, X } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchInput({ value, onChange, placeholder = "بحث عن طبيب..." }: SearchInputProps) {
  return (
    <div className="relative group w-full mb-6">
      <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
        <Search size={18} className="text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white border border-slate-100 py-3.5 pr-12 pl-10 rounded-2xl text-sm font-bold text-slate-700 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all shadow-sm"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute inset-y-0 left-4 flex items-center text-slate-300 hover:text-rose-500 transition-colors"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}