"use client"; // Required for state and AnimatePresence

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Statistics from "@/components/mainpage/statistics";
import UserGrid from "@/components/mainpage/UserGrid";
import DoctorProfile from "@/components/DoctorProfile/DoctorProfile";
import { Doctor } from "./doctors/data"; // Ensure path to your Doctor interface is correct

export default function Dashboard() {
  // 1. Add state to track which doctor is selected
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  return (
    <div className="space-y-4">
      {/* 2. Wrap with AnimatePresence to handle the transition animation */}
      <AnimatePresence mode="wait">
        {selectedDoctor ? (
          /* 3. View: Doctor Profile - Shows when a doctor is clicked */
          <motion.div
            key="profile-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <DoctorProfile 
              doctor={selectedDoctor} 
              onBack={() => setSelectedDoctor(null)} 
            />
          </motion.div>
        ) : (
          /* 4. View: Main Dashboard - Shows by default */
          <motion.div
            key="dashboard-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <section>
              <Statistics />
            </section>

            <section>
              {/* 5. Pass the state setter to UserGrid */}
              <UserGrid onDoctorClick={(doctor) => setSelectedDoctor(doctor)} />
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}