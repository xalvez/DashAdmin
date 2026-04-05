export interface Doctor {
  doctorId: string
  firstName: string
  middleName?: string
  lastName: string
  specialty?: string
  image?: string

  posts?: {
    data: any[]
  }

  gallery?: {
    data: any[]
  }
}