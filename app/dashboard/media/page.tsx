"use client";

import { useState } from "react";
import {
  Image as ImageIcon,
  FileText,
  Calendar,
  ChevronDown,
} from "lucide-react";
import GalleryView from "@/components/media/GalleryView";
import PostsView from "@/components/media/PostsView";
import DoctorActivitySidebar from "@/components/media/activedoctors";

export default function MediaManager() {
  const [activeTab, setActiveTab] = useState<"gallery" | "posts">("posts");

  return (
    <div
      className="rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-sm"
      dir="rtl"
    >
      {/* Tab Navigation */}
      <div className="flex items-center justify-between px-8 py-4 border-b border-gray-50"></div>

      <div className="flex flex-col lg:flex-row min-h-150">
        {/* Main Content Area (Right side in RTL) */}
        <main className="flex-1 overflow-y-auto bg-white border-l border-gray-100">
          <div className="flex gap-8 p-3">
            <TabButton
              active={activeTab === "gallery"}
              onClick={() => setActiveTab("gallery")}
              icon={<ImageIcon size={20} />}
              label="معرض"
            />
            <TabButton
              active={activeTab === "posts"}
              onClick={() => setActiveTab("posts")}
              icon={<FileText size={20} />}
              label="بوستات"
            />
          </div>

          {activeTab === "gallery" ? <GalleryView /> : <PostsView />}
        </main>

        {/* Sidebar Area (Left side in RTL) */}
        <aside className="w-full lg:w-80 bg-slate-50/20">
          <DoctorActivitySidebar activeDoctors={[]} />
        </aside>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: any) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 pb-4 px-2 font-bold transition-all relative ${
        active ? "text-cyan-500" : "text-gray-400 hover:text-gray-600"
      }`}
    >
      <span className="text-sm md:text-base">{label}</span>
      {icon}
      {active && (
        <span className="absolute -bottom-px left-0 right-0 h-0.5 bg-cyan-500 rounded-full" />
      )}
    </button>
  );
}
