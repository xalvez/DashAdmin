"use client";

import { Calendar as CalendarIcon , ChevronDown, ArrowUpDown } from "lucide-react";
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
      className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8"
      dir="rtl"
    >
      {/* 1. Status Tabs - Now scrollable on mobile */}
      <div
        className="w-full bg-white p-2 rounded-2xl shadow-sm border border-gray-100/50"
        dir="rtl"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onStatusChange(tab.id)}
              className={`
          /* Sizing */
          w-full px-6 py-3 rounded-xl 
          /* Typography */
          text-sm font-bold text-center
          /* Interactions */
          cursor-pointer transition-all duration-200
          
          ${
            activeStatus === tab.id
              ? "bg-gray-100 text-black shadow-inner"
              : "text-gray-400 hover:text-gray-600 hover:bg-gray-50/50"
          }
        `}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Actions Container - Stacked on tiny screens, row on others */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Date Picker Button */}
        <Popover>
          <PopoverTrigger asChild>
            <button
              className={`flex items-center justify-center shrink-0 w-11 h-11 md:w-12 md:h-12 cursor-pointer bg-white rounded-2xl shadow-sm transition-all border-none ${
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

        {/* Sort Select - Flexible width on mobile */}
<div className="flex-1 lg:flex-none">
  <Select
    defaultValue="newest"
    onValueChange={(val) => onSortChange(val as "newest" | "oldest")}
  >
    <SelectTrigger 
      className="
        /* Standard sizing */
        w-full lg:w-48 h-10 px-3 
        /* Clean Border look */
        bg-white border border-gray-200 rounded-lg
        /* Text styling */
        text-sm font-medium text-gray-700
        /* States */
        hover:bg-gray-50 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500
        transition-all cursor-pointer outline-none flex justify-between items-center
      "
    >
      <div className="flex items-center gap-2">
        <ArrowUpDown size={14} className="text-gray-400" />
        <SelectValue placeholder="ترتيب حسب" />
      </div>
    </SelectTrigger>

    {/* position="popper" ensures it appears UNDER the select */}
    <SelectContent 
      position="popper" 
      sideOffset={4}
      className="
        /* Matches the trigger width */
        w-(--radix-select-trigger-width) 
        min-w-40
        rounded-lg border border-gray-200 shadow-lg bg-white z-50
      "
    >
      <SelectItem 
        value="newest" 
        className="text-sm py-2.5 px-3 focus:bg-gray-100 focus:text-black cursor-pointer transition-colors"
      >
        الأحدث أولاً
      </SelectItem>
      <SelectItem 
        value="oldest" 
        className="text-sm py-2.5 px-3 focus:bg-gray-100 focus:text-black cursor-pointer transition-colors"
      >
        الأقدم أولاً
      </SelectItem>
    </SelectContent>  
  </Select>
</div>
      </div>
    </div>
  );
}
