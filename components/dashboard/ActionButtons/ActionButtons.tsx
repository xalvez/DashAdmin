"use client";

import React from "react";
import { Check, X } from "lucide-react";
import { motion } from "framer-motion";

interface ActionButtonsProps {
  onAccept: () => void;
  onRefuse: () => void;
  status?: "pending" | "accepted" | "refused";
  variant?: "full" | "icon";
  size?: "sm" | "md" | "lg";
}

export const ActionButtons = ({ 
  onAccept, 
  onRefuse, 
  status = "pending",
  variant = "full" 
}: ActionButtonsProps) => {
  if (status !== "pending") return null;

  const baseBtnClass = "flex items-center justify-center gap-2 font-bold transition-all rounded-xl hover:shadow-lg active:scale-95";
  
  if (variant === "icon") {
    return (
      <div className="flex gap-2 cursor-pointer">
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={onAccept}
          className={`${baseBtnClass} p-2 bg-emerald-500 text-white hover:bg-emerald-600`}
        >
          <Check size={18} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={onRefuse}
          className={`${baseBtnClass} p-2 bg-rose-500 text-white hover:bg-rose-600`}
        >
          <X size={18} />
        </motion.button>
      </div>
    );
  }

  return (
    <div className="flex gap-3 w-full cursor-pointer ">
      <motion.button
        whileHover={{ y: -2 }}
        onClick={onAccept}
        className={`${baseBtnClass} flex-1 py-3 bg-linear-to-r from-emerald-500 to-teal-500 text-white cursor-pointer text-sm`}
      >
        <Check size={18} />
        <span>قبول</span>
      </motion.button>
      <motion.button
        whileHover={{ y: -2 }}
        onClick={onRefuse}
        className={`${baseBtnClass} flex-1 py-3 bg-linear-to-r from-rose-500 to-pink-500 cursor-pointer text-white text-sm`}
      >
        <X size={18} />
        <span>رفض</span>
      </motion.button>
    </div>
  );
};