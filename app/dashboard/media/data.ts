export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  image: string;
  hasPosts: boolean;
  hasGallery: boolean;
}

// export const MOCK_DOCTORS: Doctor[] = [
//   {
//     id: "1",
//     name: "Dr Ahmad Ali",
//     specialty: "Cardiology",
//     image: "https://i.pravatar.cc/150?img=1",
//     hasPosts: false,
//     hasGallery: false,
//   },
//   {
//     id: "2",
//     name: "Dr Sara Khaled",
//     specialty: "Dermatology",
//     image: "https://i.pravatar.cc/150?img=2",
//     hasPosts: false,
//     hasGallery: true,
//   },
//   {
//     id: "3",
//     name: "Dr Omar Hasan",
//     specialty: "Dentist",
//     image: "https://i.pravatar.cc/150?img=3",
//     hasPosts: true,
//     hasGallery: true,
//   },
// ];

// generate remaining doctors automatically
// for (let i = 4; i <= 50; i++) {
//   MOCK_DOCTORS.push({
//     id: `i`,
//     name: `Doctor ${i}`,
//     specialty: ["Cardiology", "Dentist", "Neurology", "Dermatology"][i % 4],
//     image: `https://i.pravatar.cc/150?img=${i}`,
//     hasPosts: i % 3 === 0,
//     hasGallery: i % 4 === 0,
//   });
// }