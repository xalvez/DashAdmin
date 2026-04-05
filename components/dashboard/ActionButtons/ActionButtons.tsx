"use client";

import React from "react";
import { Check, X } from "lucide-react";
import { motion } from "framer-motion";

interface ActionButtonsProps {
  onAccept: () => void;
  onRefuse: () => void;
  status?: "pending" | "approved" | "rejected" | "all";
  variant?: "full" | "icon";
  size?: "sm" | "md" | "lg";
}

export const ActionButtons = ({
  onAccept,
  onRefuse,
  status = "pending",
  variant = "full",
}: ActionButtonsProps) => {
  if (status !== "pending") return null;

  const baseBtnClass =
    "flex items-center justify-center gap-2 font-bold transition-all rounded-xl hover:shadow-lg active:scale-95";

  if (variant === "icon") {
    return (
      <div className="flex gap-2 cursor-pointer">
        <motion.button
          onClick={onAccept}
          className={`${baseBtnClass} p-2 bg-emerald-500 text-white hover:bg-emerald-600`}
        >
          <Check size={18} />
        </motion.button>
        <motion.button
          onClick={onRefuse}
          className={`${baseBtnClass} p-2 bg-rose-500 text-white hover:bg-rose-600`}
        >
          <X size={18} />
        </motion.button>
      </div>
    );
  }

  return (
    <div className="flex gap-3 w-full ">
      <motion.button
        onClick={onAccept}
        className={`${baseBtnClass} flex-1 py-3 bg-white border-2 border-green-600 text-green-500 hover:bg-green-400 hover:text-white cursor-pointer text-sm`}
      >
        <Check size={18} />
        <span>قبول</span>
      </motion.button>
      <motion.button
        onClick={onRefuse}
        className={`${baseBtnClass} flex-1 py-3 bg-white border-2 border-red-600 cursor-pointer text-red-500 hover:bg-red-400 hover:text-white text-sm`}
      >
        <X size={18} />
        <span>رفض</span>
      </motion.button>
    </div>
  );
};
