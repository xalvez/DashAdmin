"use client";

import { Calendar as CalendarIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

interface FilterTab {
  id: string;
  label: string;
}

interface DashboardFiltersProps {
  tabs: FilterTab[];
  activeStatus: string;
  onStatusChange: (status: string) => void;
  onSortChange: (sort: "newest" | "oldest") => void;
  onDateChange: (date: Date | undefined) => void;
  selectedDate: Date | undefined;
}

export function DashboardFilters({
  tabs,
  activeStatus,
  onStatusChange,
  onSortChange,
  onDateChange,
  selectedDate,
}: DashboardFiltersProps) {
  return (
    <div
      className="flex flex-wrap items-center justify-between gap-4 mb-8"
      dir="rtl"
    >
      {/* 1. Status Tabs with "All" support */}
      <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100/50 gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onStatusChange(tab.id)}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition-all ${
              activeStatus === tab.id
                ? "bg-gray-100 text-black shadow-inner"
                : "text-gray-400 hover:text-gray-600 hover:bg-gray-50/50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <Popover>
          <PopoverTrigger asChild>
            <button
              className={`flex items-center justify-center w-12 h-12 cursor-pointer bg-white rounded-2xl shadow-sm transition-all border-none ${
                selectedDate
                  ? "text-[#14b8a6] ring-2 ring-[#14b8a6]/10"
                  : "text-gray-400 hover:text-[#14b8a6]"
              }`}
            >
              <CalendarIcon size={20} />
            </button>
          </PopoverTrigger>
          <PopoverContent
            className="w-auto p-0 rounded-[2rem] border-none shadow-2xl"
            align="end"
          >
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={onDateChange}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        <Select
          defaultValue="newest"
          onValueChange={(val) => onSortChange(val as "newest" | "oldest")}
        >
          <SelectTrigger className="w-45 bg-white border-none rounded-2xl h-12 shadow-sm font-bold px-4 focus:ring-0 cursor-pointer">
            <SelectValue placeholder="ترتيب حسب" />
          </SelectTrigger>
          <SelectContent className="rounded-2xl border-none shadow-xl">
            <SelectItem value="newest" className="font-bold py-3">
              الأحدث أولاً
            </SelectItem>
            <SelectItem value="oldest" className="font-bold py-3">
              الأقدم أولاً
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
