export async function fetchDoctors(page: number, limit: number) {
  console.log("📡 Fetching doctors from API");

  const token = localStorage.getItem("accessToken");

  console.log("🔑 Access Token:", token);

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/doctors?page=${page}&limit=${limit}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  console.log("📦 Doctors API Response:", data);

  return data;
}