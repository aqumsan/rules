import { useState } from 'react'
import { Menu, X, Globe, ChevronDown, Phone, Mail, MapPin, Share2, AtSign, PlayCircle, MessageSquare } from 'lucide-react'
import { useApp } from '../context'
import { t } from '../i18n'
import type { Language } from '../types'
import logoImg from '../imports/2222222222222222.png'

const navLinks = [
  { key: 'nav_home' as const, page: 'home' as const },
  { key: 'nav_courses' as const, page: 'courses' as const },
  { key: 'nav_instructors' as const, page: 'instructors' as const },
  { key: 'nav_library' as const, page: 'library' as const },
  { key: 'nav_blog' as const, page: 'blog' as const },
  { key: 'nav_china' as const, page: 'china' as const }, // <-- تمت الإضافه هنا
  { key: 'nav_about' as const, page: 'about' as const },
  { key: 'nav_contact' as const, page: 'contact' as const },
]

const langs: { code: Language; label: string; flag: string }[] = [
  { code: 'ar', label: 'العربية', flag: '🇸🇦' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
]

export function Navbar() {
  const { lang, setLang, page, setPage, isLoggedIn, setShowAuth, user } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [langDropdown, setLangDropdown] = useState(false)

  const currentLang = langs.find(l => l.code === lang)!

  return (
    <nav
      className="bg-chinese-pattern fixed top-0 left-0 right-0 z-50"
      style={{
       
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(229,201,153,0.2)',
      }}
    >
      {/* Top bar */}
      <div style={{ background: 'rgba(30,0,0,0.7)', borderBottom: '1px solid rgba(229,201,153,0.1)' }}>
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between text-xs" style={{ color: 'rgba(229,201,153,0.75)' }}>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><Phone size={11} /><span dir="ltr">+966 11 XXX XXXX</span></span>
            <span className="flex items-center gap-1.5"><Mail size={11} /><span>info@lisanal-sharq.sa</span></span>
          </div>
          <span className="flex items-center gap-1.5"><MapPin size={11} />الرياض، المملكة العربية السعودية</span>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-4">
        {/* Logo */}
        <button onClick={() => setPage('home')} className="flex items-center flex-shrink-0">
          <img
            src={logoImg}
            alt="معهد لسان الشرق للغة الصينية"
            className="h-12 object-contain"
            style={{ filter: 'brightness(1.05)' }}
          />
        </button>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-0.5">
          {navLinks.map(link => (
            <button
              key={link.key}
              onClick={() => setPage(link.page)}
              className="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
              style={{
                color: page === link.page ? '#e5c999' : 'rgba(255,255,255,0.75)',
                background: page === link.page ? 'rgba(229,201,153,0.1)' : 'transparent',
                borderBottom: page === link.page ? '2px solid #e5c999' : '2px solid transparent',
              }}
            >
              {t(lang, link.key)}
            </button>
          ))}
        </div>

        {/* Right controls */}
        <div className="hidden lg:flex items-center gap-2">
          {/* Language switcher */}
          <div className="relative">
            <button
              onClick={() => setLangDropdown(!langDropdown)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm transition-all btn-outline"
            >
              <Globe size={13} />
              <span>{currentLang.flag} {currentLang.label}</span>
              <ChevronDown size={11} />
            </button>
            {langDropdown && (
              <div
                className="absolute top-full mt-1 right-0 rounded-xl overflow-hidden shadow-2xl z-50 min-w-32"
                style={{ background: '#4a0000', border: '1px solid rgba(229,201,153,0.3)' }}
              >
                {langs.map(l => (
                  <button
                    key={l.code}
                    onClick={() => { setLang(l.code); setLangDropdown(false) }}
                    className="w-full px-4 py-2.5 text-sm text-right flex items-center gap-2 transition-colors"
                    style={{
                      color: lang === l.code ? '#e5c999' : 'rgba(255,255,255,0.7)',
                      background: lang === l.code ? 'rgba(229,201,153,0.1)' : 'transparent',
                    }}
                  >
                    <span>{l.flag}</span><span>{l.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {isLoggedIn ? (
            <button
              onClick={() => setPage('profile')}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all btn-outline"
            >
              <img src={user?.avatar} alt="avatar" className="w-6 h-6 rounded-full object-cover" />
              {t(lang, 'nav_profile')}
            </button>
          ) : (
            <>
              <button onClick={() => setShowAuth('login')} className="px-4 py-2 rounded-lg text-sm font-medium btn-outline">
                {t(lang, 'nav_login')}
              </button>
              <button
                onClick={() => setShowAuth('register')}
                className="px-4 py-2 rounded-lg text-sm font-bold btn-gold"
              >
                {t(lang, 'nav_register')}
              </button>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="lg:hidden p-2 rounded-lg" style={{ color: '#e5c999' }} onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden px-4 pb-4 border-t" style={{ borderColor: 'rgba(229,201,153,0.1)', background: 'rgba(40,0,0,0.98)' }}>
          <div className="pt-4 flex flex-col gap-1">
            {navLinks.map(link => (
              <button
                key={link.key}
                onClick={() => { setPage(link.page); setMobileOpen(false) }}
                className="px-4 py-3 rounded-lg text-sm font-medium text-right transition-all"
                style={{
                  color: page === link.page ? '#e5c999' : 'rgba(255,255,255,0.8)',
                  background: page === link.page ? 'rgba(229,201,153,0.1)' : 'transparent',
                }}
              >
                {t(lang, link.key)}
              </button>
            ))}
            <div className="mt-3 pt-3 border-t flex flex-col gap-2" style={{ borderColor: 'rgba(229,201,153,0.1)' }}>
              <div className="flex gap-2">
                {langs.map(l => (
                  <button
                    key={l.code}
                    onClick={() => { setLang(l.code); setMobileOpen(false) }}
                    className="flex-1 py-2 rounded-lg text-xs font-medium transition-all"
                    style={{
                      background: lang === l.code ? 'rgba(229,201,153,0.15)' : 'rgba(255,255,255,0.05)',
                      color: lang === l.code ? '#e5c999' : 'rgba(255,255,255,0.6)',
                      border: lang === l.code ? '1px solid rgba(229,201,153,0.4)' : '1px solid rgba(255,255,255,0.1)',
                    }}
                  >
                    {l.flag} {l.label}
                  </button>
                ))}
              </div>
              {!isLoggedIn ? (
                <div className="flex gap-2">
                  <button onClick={() => { setShowAuth('login'); setMobileOpen(false) }} className="flex-1 py-2 rounded-lg text-sm font-medium btn-outline">
                    {t(lang, 'nav_login')}
                  </button>
                  <button onClick={() => { setShowAuth('register'); setMobileOpen(false) }} className="flex-1 py-2 rounded-lg text-sm font-bold btn-gold">
                    {t(lang, 'nav_register')}
                  </button>
                </div>
              ) : (
                <button onClick={() => { setPage('profile'); setMobileOpen(false) }} className="py-2 rounded-lg text-sm font-medium btn-outline">
                  {t(lang, 'nav_profile')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export function Footer() {
  const { lang, setPage } = useApp()

  // تجميع كل روابط القائمة السريعة معاً لسهولة التقسيم
  const allQuickLinks = [
    ...navLinks.map(link => ({ label: t(lang, link.key), page: link.page })),
    { label: 'عن الصين', page: 'china' },
    { label: 'الشروط والأحكام', page: 'terms' },
  ]

  // تقسيم الروابط إلى نصفين بالتساوي
  const midPoint = Math.ceil(allQuickLinks.length / 2)
  const firstColLinks = allQuickLinks.slice(0, midPoint)
  const secondColLinks = allQuickLinks.slice(midPoint)

return (
    <footer style={{ background: '#3a0000', borderTop: '1px solid rgba(229,201,153,0.15)' }}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* تم تغيير شبكة الأعمدة لتستوعب الأقسام الإضافية بشكل مريح */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          
          {/* Brand (يأخذ عمودين) */}
          <div className="md:col-span-2">
            <div className="mb-5">
              <img
                src={logoImg}
                alt="معهد لسان الشرق للغة الصينية"
                className="h-14 object-contain"
                style={{ filter: 'brightness(1.05)' }}
              />
            </div>
            <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.5)' }}>
              معهد لسان الشرق للغة الصينية — المنصة التعليمية السعودية الأولى المتخصصة في تعليم اللغة الصينية. نحن ملتزمون بتقديم أفضل تجربة تعليمية للمتدربين.
            </p>
            <div className="flex items-center gap-3">
              {[
                { Icon: AtSign, label: 'Twitter' },
                { Icon: Share2, label: 'Facebook' },
                { Icon: MessageSquare, label: 'Instagram' },
                { Icon: PlayCircle, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all"
                  style={{ background: 'rgba(229,201,153,0.1)', color: 'rgba(229,201,153,0.7)' }}
                  aria-label={label}
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick links - Part 1 (العمود الأول من الروابط السريعة) */}
          <div>
            <h4 className="font-bold mb-4" style={{ color: '#e5c999' }}>روابط سريعة</h4>
            <div className="flex flex-col gap-2">
              {firstColLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => setPage(link.page)}
                  className="text-sm text-right transition-colors"
                  style={{ color: 'rgba(255,255,255,0.5)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#e5c999')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick links - Part 2 (العمود الثاني من الروابط السريعة) */}
          <div>
            <h4 className="font-bold mb-4" style={{ color: 'transparent' }}>تكملة الروابط</h4> {/* عنوان مخفي لضبط المحاذاة مع باقي الأعمدة */}
            <div className="flex flex-col gap-2">
              {secondColLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => setPage(link.page)}
                  className="text-sm text-right transition-colors"
                  style={{ color: 'rgba(255,255,255,0.5)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#e5c999')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact (تواصل معنا) */}
          <div>
            <h4 className="font-bold mb-4" style={{ color: '#e5c999' }}>{t(lang, 'footer_contact')}</h4>
            <div className="flex flex-col gap-3">
              {[
                { Icon: Phone, text: '+966 11 XXX XXXX' },
                { Icon: Mail, text: 'info@lisanal-sharq.sa' },
                { Icon: MapPin, text: 'الرياض، المملكة العربية السعودية' },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-start gap-2.5 text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  <Icon size={14} className="mt-0.5 flex-shrink-0" style={{ color: '#e5c999' }} />
                  <span dir={text.startsWith('+') ? 'ltr' : undefined}>{text}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(229,201,153,0.08)', background: 'rgba(0,0,0,0.35)' }}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
          <span>© 2025 معهد لسان الشرق للغة الصينية. جميع الحقوق محفوظة</span>
          <span className="font-chinese" style={{ color: 'rgba(229,201,153,0.3)' }}>东方语中文学院 ®</span>
        </div>
      </div>
    </footer>
  )
}
