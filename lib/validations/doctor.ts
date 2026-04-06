// @/lib/validations/doctor.ts
import { z } from "zod";

export const doctorSchema = z
  .object({
    firstName: z.string().min(1, "الاسم الأول مطلوب"),
    fatherName: z.string().min(1, "اسم الأب مطلوب"),
    lastName: z.string().min(1, "الكنية مطلوبة"),

    sex: z
      .enum(["male", "female"])
      .refine((val) => val === "male" || val === "female", {
        message: "يرجى اختيار الجنس (ذكر أو أنثى)",
      }),

    generalSpecialty: z.string().min(1, "الاختصاص العام مطلوب"),
    specialty: z.string().min(1, "التخصص مطلوب"),
    province: z.string().min(1, "المحافظة مطلوبة"),
    city: z.string().min(1, "المدينة مطلوبة"),

    // Optional Fields
    center: z.string().optional().or(z.literal("")),
    hospital: z.string().optional().or(z.literal("")),

    username: z.string().min(3, "اسم المستخدم يجب أن يكون 3 أحرف على الأقل"),
    phone: z.string().min(10, "رقم الهاتف غير صالح"),
    password: z.string().min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل"),
    confirmPassword: z.string(),

    // Files (assuming they are File objects or undefined)
    licenseFile: z.any().optional(),
    certificateFile: z.any().optional(),
    location: z.any().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "كلمة المرور غير متطابقة",
    path: ["confirmPassword"],
  });
