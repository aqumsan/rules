export type Language = 'ar' | 'en' | 'zh'
export type Page =
  | 'home'
  | 'courses'
  | 'course-detail'
  | 'instructors'
  | 'about'
  | 'library'
  | 'blog'
  | 'contact'
  | 'profile'
  | 'payment'
  | 'china'

export interface LocalizedText {
  ar: string
  en: string
  zh: string
}

export interface Course {
  id: string
  number: string
  name: LocalizedText
  description: LocalizedText
  objectives: LocalizedText[]
  outcomes: LocalizedText[]
  targetAudience: LocalizedText
  prerequisites: LocalizedText
  hours: number
  days: number
  startDate: string
  endDate: string
  language: string
  type: 'presence' | 'online-sync' | 'online-async' | 'blended'
  minPassGrade: number
  instructorId: string
  capacity: number
  enrolled: number
  category: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'all'
  image: string
  price: number
  rating: number
  reviewCount: number
  zoomLink: string
  curriculum: {
    title: LocalizedText
    sessions: LocalizedText[]
  }[]
}

export interface Instructor {
  id: string
  name: LocalizedText
  title: LocalizedText
  bio: LocalizedText
  photo: string
  courses: string[]
  rating: number
  reviewCount: number
  studentsCount: number
  experience: number
  social: {
    twitter?: string
    linkedin?: string
    email: string
  }
  specializations: LocalizedText[]
}

export interface BlogPost {
  id: string
  title: LocalizedText
  excerpt: LocalizedText
  content: LocalizedText
  image: string
  author: string
  date: string
  category: LocalizedText
  tags: string[]
  readTime: number
}

export interface Testimonial {
  id: string
  name: string
  course: LocalizedText
  rating: number
  text: LocalizedText
  avatar: string
  date: string
}

export interface LibraryItem {
  id: string
  title: LocalizedText
  description: LocalizedText
  type: 'video' | 'pdf' | 'audio' | 'quiz'
  category: string
  level: string
  duration?: string
  downloads?: number
  image: string
}

export interface UserProfile {
  nationalId: string
  fullNameAr: string
  fullNameEn: string
  birthDate: string
  gender: 'male' | 'female'
  nationality: string
  phone: string
  email: string
  city: string
  region: string
  education: string
  specialization: string
  graduationYear: string
  employer: string
  jobTitle: string
  yearsExperience: string
  avatar: string
  enrolledCourses: string[]
}
