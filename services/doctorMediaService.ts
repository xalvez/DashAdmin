// services/doctorMediaService.ts
// export interface Post {
//   postId: string;
//   content: string;
//   date: string;
//   status: string;
//   image?: string;
//   createdAt: string;
// }

export interface Post {
  postId: string;
  content: string;
  status: "pending" | "approved" | "rejected" | "all";
  images: string[];
  createdAt: string; // <--- add this
  doctorInfo?: {
    fullName: string;
    image?: string | null;
    publicSpecialization: string;
    privateSpecialization: string;
  };
}

export interface GalleryItem {
  imageId: string; // the ID of the image
  url: string; // full URL of the image
  fileName: string; // path or file name
  bucket: string; // storage bucket name
  uploadedAt: string; // timestamp of upload
  status: "PENDING" | "APPROVED" | "REJECTED"; // status from API
  _id: string; // database ID
}


export interface GalleryResponse {
  gallery: {
    data: GalleryItem[];
    [key: string]: any; // allow other properties if any
  };
  [key: string]: any; // allow other root-level properties if any
}

export interface Question {
  questionId: string;
  userId: string;
  username: string;
  userImage: string | null;
  content: string;
  images: string[];
  specializationIds: string[];
  approvalStatus: string;
  hasText: boolean;
  hasImages: boolean;
  createdAt: string;
}

export async function fetchDoctorPosts(doctorName: string, status?: string) {
  const token = localStorage.getItem("accessToken");

  let url = `${process.env.NEXT_PUBLIC_ADMIN_DASHBOARD_API_URL}/admin/posts/all-posts?doctorName=${doctorName}`;

  if (status) {
    url += `&status=${status}`;
  }

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();

  console.log("📥 Posts from API:", data);

  return data?.posts?.data || [];
}

export async function fetchDoctorGallery(
  doctorId: string,
): Promise<GalleryResponse> {
  const token = localStorage.getItem("accessToken");

  const url = `${process.env.NEXT_PUBLIC_ADMIN_DASHBOARD_API_URL}/admin/${doctorId}/gallery`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Failed to fetch gallery");

  const data: GalleryResponse = await res.json();

  console.log("📥 Full gallery API response:", data);

  return data; // return full response
}

export async function approvePost(postId: string) {
  const token = localStorage.getItem("accessToken");

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_ADMIN_DASHBOARD_API_URL}/admin/${postId}/approve`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (!res.ok) {
    throw new Error("Failed to approve post");
  }

  return res.json();
}

export async function rejectPost(postId: string) {
  const token = localStorage.getItem("accessToken");

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_ADMIN_DASHBOARD_API_URL}/admin/${postId}/reject`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (!res.ok) {
    throw new Error("Failed to reject post");
  }

  return res.json();
}

 // Approve gallery image
export async function approveGallery(doctorId: string, imageId: string) {
  const token = localStorage.getItem("accessToken");

  console.log("🚀 Approving image:", imageId, "for doctor:", doctorId);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_ADMIN_DASHBOARD_API_URL}/admin/${doctorId}/gallery/approve`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ imageIds: [imageId] }), // send both
    }
  );

  if (!res.ok) {
    throw new Error(`Failed to approve gallery image: ${res.status}`);
  }

  const data = await res.json();
  console.log("✅ Gallery approve response:", data);
  return data;
}

// Reject gallery image
export async function rejectGallery(doctorId: string, imageId: string) {
  const token = localStorage.getItem("accessToken");

  console.log("🚀 Rejecting image:", imageId, "for doctor:", doctorId);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_ADMIN_DASHBOARD_API_URL}/admin/${doctorId}/gallery/reject`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ imageIds: [imageId] }), // send both
    }
  );

  if (!res.ok) {
    throw new Error(`Failed to reject gallery image: ${res.status}`);
  }

  const data = await res.json();
  console.log("❌ Gallery reject response:", data);
  return data;
}


 