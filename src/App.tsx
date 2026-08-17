import { useEffect, useState } from 'react'   // ⬅️ أضفنا useState هنا
import { AppProvider, useApp } from './context'
import { Navbar, Footer } from './components/Layout'
import { AuthModal } from './components/AuthModal'
import HomePage from './pages/HomePage'
import CoursesPage from './pages/CoursesPage'
import CourseDetailPage from './pages/CourseDetailPage'
import InstructorsPage from './pages/InstructorsPage'
import AboutPage from './pages/AboutPage'
import LibraryPage from './pages/LibraryPage'
import BlogPage from './pages/BlogPage'
import ContactPage from './pages/ContactPage'
import ProfilePage from './pages/ProfilePage'
import PaymentPage from './pages/PaymentPage'
import ChinaPage from './pages/ChinaPage'
import TermsPage from './pages/TermsPage'

// ⬅️ Component جديد أضفناه هنا
function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement
      setProgress((scrollTop / (scrollHeight - clientHeight)) * 100)
    }
    window.addEventListener('scroll', update)
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <div
      className="fixed top-0 left-0 z-[9999] h-0.5"
      style={{
        width: `${progress}%`,
        background: 'linear-gradient(90deg, #700000, #c9a96e, #e5c999)',
        transition: 'width 0.1s ease',
      }}
    />
  )
}

function AppContent() {
  const { page, lang, isLoggedIn } = useApp()

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [page, lang])

  const renderPage = () => {
    switch (page) {
      case 'courses': return <CoursesPage />
      case 'course-detail': return <CourseDetailPage />
      case 'instructors': return <InstructorsPage />
      case 'about': return <AboutPage />
      case 'library': return <LibraryPage />
      case 'blog': return <BlogPage />
      case 'contact': return <ContactPage />
      case 'profile': return isLoggedIn ? <ProfilePage /> : <HomePage />
      case 'payment': return <PaymentPage />
      case 'china': return <ChinaPage />
      case 'terms': return <TermsPage />
      default: return <HomePage />
    }
  }

  return (
    <div
      style={{
        fontFamily: "'Cairo', sans-serif",
        background: '#700000',
        color: '#ffffff',
        minHeight: '100vh',
        direction: lang === 'ar' ? 'rtl' : 'ltr',
      }}
    >
      <ScrollProgress />   {/* ⬅️ هنا — أول شي داخل الـ div */}
      <Navbar />
      <main>{renderPage()}</main>
      <Footer />
      <AuthModal />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}