export interface Doctor {
  id: string;
  name: string;
  location: string;
  experience: string;
  specialty: string;
  progress: number;
  status: "accepted" | "pending" | "refused";
  createdAt: string;
  image?: string;
  // Extended fields for Profile View
  phone: string;
  about: string;
  workPlaces: string[];
  views: string;
  rating: string;
  consultationTime: string;
  onlineStatus?: "online" | "busy" | "away";
  count?: number;
}

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: "1",
    name: "جوسلين دندور",
    location: "دمشق | القصاع",
    experience: "7 سنين من الخبرة",
    specialty: "أذن أنف حنجرة",
    progress: 85,
    status: "accepted",
    createdAt: "2024-03-25",
    phone: "0960015453",
    about: "طبيبة متميزة متخصصة في أمراض وجراحة الأذن والأنف والحنجرة، تمتلك خبرة واسعة في التشخيص الدقيق والعلاجات الجراحية الحديثة.",
    workPlaces: ["مركز ميرور", "مشفى المجتهد"],
    views: "2.5k",
    rating: "4.9",
    consultationTime: "30 دقيقة",
    image: "https://i.pravatar.cc/150?u=1"
  },
  {
    id: "2",
    name: "أحمد المحمد",
    location: "حلب | الشهباء",
    experience: "10 سنين من الخبرة",
    specialty: "جراحة عامة",
    progress: 90,
    status: "accepted",
    createdAt: "2024-03-20",
    phone: "0955123456",
    about: "أخصائي في الجراحة العامة والجراحة التنظيرية، يشرف على العديد من العمليات الجراحية الكبرى ولديه سجل حافل بالنجاحات.",
    workPlaces: ["مشفى الرازي", "العيادة التخصصية"],
    views: "1.8k",
    rating: "4.8",
    consultationTime: "45 دقيقة",
    image: "https://i.pravatar.cc/150?u=2"
  },
  {
    id: "3",
    name: "سارة العلي",
    location: "حمص | الإنشاءات",
    experience: "5 سنين من الخبرة",
    specialty: "طب الأطفال",
    progress: 75,
    status: "pending",
    createdAt: "2024-03-28",
    phone: "0944987654",
    about: "أخصائية طب الأطفال وحديثي الولادة، تهتم بتقديم الرعاية الصحية المتكاملة للأطفال ومتابعة نموهم البدني والذهني.",
    workPlaces: ["مشفى البر"],
    views: "950",
    rating: "4.7",
    consultationTime: "20 دقيقة",
    image: "https://i.pravatar.cc/150?u=3"
  },
  {
    id: "4",
    name: "محمد الحكيم",
    location: "اللاذقية | المشروع الأول",
    experience: "12 سنة من الخبرة",
    specialty: "أمراض القلب",
    progress: 95,
    status: "accepted",
    createdAt: "2024-03-15",
    phone: "0933555222",
    about: "استشاري أمراض القلب والقسطرة القلبية، متخصص في علاج الحالات المعقدة واضطرابات نظم القلب.",
    workPlaces: ["مشفى تشرين الجامعي", "مركز القلب الحديث"],
    views: "3.2k",
    rating: "5.0",
    consultationTime: "60 دقيقة",
    image: "https://i.pravatar.cc/150?u=4"
  },
  {
    id: "5",
    name: "ليلى حسن",
    location: "طرطوس | الكورنيش",
    experience: "4 سنين من الخبرة",
    specialty: "طب الأسنان",
    progress: 60,
    status: "pending",
    createdAt: "2024-03-30",
    phone: "0999888777",
    about: "طبيبة أسنان عامة متخصصة في تجميل الأسنان والمعالجات اللبية باستخدام أحدث التقنيات الرقمية.",
    workPlaces: ["عيادة سمايل"],
    views: "1.1k",
    rating: "4.6",
    consultationTime: "30 دقيقة",
    image: "https://i.pravatar.cc/150?u=5"
  },
  {
    id: "6",
    name: "عمر الفاروق",
    location: "دمشق | المزة",
    experience: "8 سنين من الخبرة",
    specialty: "الأمراض الجلدية",
    progress: 40,
    status: "refused",
    createdAt: "2024-03-10",
    phone: "0911222333",
    about: "أخصائي الأمراض الجلدية والزهرية وتجميل الجلد بالليزر، يقدم حلولاً متطورة لمشاكل البشرة والشعر.",
    workPlaces: ["مركز الجلدية التخصصي"],
    views: "2.1k",
    rating: "4.4",
    consultationTime: "25 دقيقة",
    image: "https://i.pravatar.cc/150?u=6"
  }
];