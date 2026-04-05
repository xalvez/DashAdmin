"use client";

import { useEffect, useState } from "react";

export function useDoctorActivity(doctor: any) {
  const [hasActivity, setHasActivity] = useState(false);

  useEffect(() => {
    console.log("========== DOCTOR ACTIVITY CHECK ==========");

    if (!doctor) {
      console.log("❌ No doctor");
      return;
    }

    const posts = doctor?.posts?.data || [];
    const gallery = doctor?.gallery?.data || [];

    console.log("📝 Posts:", posts);
    console.log("📸 Gallery:", gallery);

    const hasPosts = posts.length > 0;
    const hasGallery = gallery.length > 0;

    console.log("Posts exist:", hasPosts);
    console.log("Gallery exist:", hasGallery);

    const activity = hasPosts || hasGallery;

    console.log("Final activity:", activity);

    setHasActivity(activity);

  }, [doctor]);

  return hasActivity;
}