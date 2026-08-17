import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Language, Page, UserProfile } from './types'

interface AppContextType {
  lang: Language
  setLang: (l: Language) => void
  page: Page
  setPage: (p: Page) => void
  selectedCourseId: string | null
  setSelectedCourseId: (id: string | null) => void
  isLoggedIn: boolean
  setIsLoggedIn: (v: boolean) => void
  showAuth: 'login' | 'register' | null
  setShowAuth: (v: 'login' | 'register' | null) => void
  user: UserProfile | null
  setUser: (u: UserProfile | null) => void
  profileTab: string
  setProfileTab: (t: string) => void
}

export const AppContext = createContext<AppContextType>({} as AppContextType)
export const useApp = () => useContext(AppContext)

const mockUser: UserProfile = {
  nationalId: '1234567890',
  fullNameAr: 'خالد عبدالله المنصور',
  fullNameEn: 'Khalid Abdullah Al-Mansour',
  birthDate: '1992-05-15',
  gender: 'male',
  nationality: 'سعودي',
  phone: '0501234567',
  email: 'khalid@example.sa',
  city: 'الرياض',
  region: 'الرياض',
  education: 'بكالوريوس',
  specialization: 'إدارة الأعمال',
  graduationYear: '2015',
  employer: 'شركة أرامكو السعودية',
  jobTitle: 'مدير مشاريع',
  yearsExperience: '8',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format',
  enrolledCourses: ['hsk1', 'travel-chinese'],
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('ar')
  const [page, setPage] = useState<Page>('home')
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showAuth, setShowAuth] = useState<'login' | 'register' | null>(null)
  const [user, setUser] = useState<UserProfile | null>(null)
  const [profileTab, setProfileTab] = useState('my_courses')

  const handleSetLang = (l: Language) => {
    setLang(l)
    document.body.classList.remove('lang-ar', 'lang-en', 'lang-zh')
    document.body.classList.add(`lang-${l}`)
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = l
  }

  const handleLogin = (v: boolean) => {
    setIsLoggedIn(v)
    if (v) setUser(mockUser)
    else { setUser(null) }
  }

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang: handleSetLang,
        page,
        setPage,
        selectedCourseId,
        setSelectedCourseId,
        isLoggedIn,
        setIsLoggedIn: handleLogin,
        showAuth,
        setShowAuth,
        user,
        setUser,
        profileTab,
        setProfileTab,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
