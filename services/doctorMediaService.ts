// services/doctorMediaService.ts
export interface Post {
  id: number;
  content: string;
  date: string;
  status: string;
  image?: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  image: string;
  date: string;
  status: "pending" | "approved" | "refused";
  likes: number;
}

export async function fetchDoctorPosts(doctorId: string, status?: string) {
  const token = localStorage.getItem("accessToken");

  const res = await fetch(
    `/api/posts?doctorId=${doctorId}${status ? `&status=${status}` : ""}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const data = await res.json();
  console.log("📥 Posts from API:", data);
  return data;
}

export async function fetchDoctorGallery(doctorId: string, status?: string) {
  const token = localStorage.getItem("accessToken");

  const res = await fetch(
    `/api/gallery?doctorId=${doctorId}${status ? `&status=${status}` : ""}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const data = await res.json();
  console.log("📥 Gallery from API:", data);
  return data;
}

export async function approvePost(postId: number) {
  const token = localStorage.getItem("accessToken");

  console.log("🚀 Approving post:", postId);

  const res = await fetch(`/admin/${postId}/approve`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();

  console.log("✅ Approve response:", data);

  return data;
}

export async function rejectPost(postId: number) {
  const token = localStorage.getItem("accessToken");

  console.log("🚀 Rejecting post:", postId);

  const res = await fetch(`/admin/${postId}/reject`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();

  console.log("❌ Reject response:", data);

  return data;
}

export async function approveGallery(doctorId: string) {
  const token = localStorage.getItem("accessToken");

  console.log("🚀 Approving gallery for doctor:", doctorId);

  const res = await fetch(`/admin/${doctorId}/gallery/approve`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();

  console.log("✅ Gallery approve response:", data);

  return data;
}

export async function rejectGallery(doctorId: string) {
  const token = localStorage.getItem("accessToken");

  console.log("🚀 Rejecting gallery for doctor:", doctorId);

  const res = await fetch(`/admin/${doctorId}/gallery/reject`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();

  console.log("❌ Gallery reject response:", data);

  return data;
}