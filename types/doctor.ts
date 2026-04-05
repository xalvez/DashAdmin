export interface Doctor {
  doctorId: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  fullName: string;
  gender: "male" | "female";      // <-- add this
  status: string;
  city?: string;
  subcity?: string;
  publicSpecialization?: string;
  privateSpecialization?: string;
  profileCompletionPercentage?: number;
  image?: string | null;          // <-- image can be null
  phones?: any[];
  lastLoginAt?: string;
  createdAt?: string;
}