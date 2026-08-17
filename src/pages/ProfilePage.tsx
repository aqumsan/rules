import { useState } from 'react'
import {
  BookOpen, CreditCard, Headphones, Edit3, LogOut,
  Video, Clock, CheckCircle, Award, Star, Send,
  BarChart2, Calendar, FileText, Camera,
} from 'lucide-react'
import { useApp } from '../context'
import { t } from '../i18n'
import { courses } from '../data'

interface RatingFormProps { label: string; onSubmit: () => void }
function RatingForm({ label, onSubmit }: RatingFormProps) {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  return (
    <div className="glass-card rounded-xl p-4">
      <h5 className="text-sm font-bold mb-3" style={{ color: '#e5c999' }}>{label}</h5>
      <div className="flex gap-1 mb-3">
        {[1, 2, 3, 4, 5].map(i => (
          <button key={i} onClick={() => setRating(i)}>
            <Star size={20} fill={i <= rating ? '#e5c999' : 'none'} style={{ color: i <= rating ? '#e5c999' : 'rgba(229,201,153,0.3)' }} />
          </button>
        ))}
      </div>
      <textarea
        className="input-field mb-3"
        rows={2}
        placeholder="اكتب تقييمك هنا..."
        value={comment}
        onChange={e => setComment(e.target.value)}
        style={{ resize: 'none' }}
      />
      <button
        onClick={onSubmit}
        className="px-4 py-2 rounded-lg text-xs font-bold"
        style={{ background: '#700000', color: '#e5c999' }}
      >
        إرسال التقييم
      </button>
    </div>
  )
}

export default function ProfilePage() {
  const { lang, setIsLoggedIn, setPage, user, setUser, profileTab, setProfileTab } = useApp()
  const [showRating, setShowRating] = useState<string | null>(null)
  const [ticketForm, setTicketForm] = useState({ subject: '', message: '' })
  const [ticketSent, setTicketSent] = useState(false)
  const [, setEditMode] = useState(false)
  const [formData, setFormData] = useState(user ?? {
    nationalId: '', fullNameAr: '', fullNameEn: '', birthDate: '', gender: 'male' as const,
    nationality: 'سعودي', phone: '', email: '', city: '', region: '',
    education: '', specialization: '', graduationYear: '', employer: '', jobTitle: '',
    yearsExperience: '', avatar: '', enrolledCourses: [],
  })

  if (!user) return null

  const enrolledCourses = courses.filter(c => user.enrolledCourses.includes(c.id))

  const tabs = [
    { id: 'my_courses', label: t(lang, 'my_courses'), icon: BookOpen },
    { id: 'subscriptions', label: t(lang, 'subscriptions'), icon: CreditCard },
    { id: 'edit_profile', label: t(lang, 'edit_profile'), icon: Edit3 },
    { id: 'support', label: t(lang, 'support'), icon: Headphones },
  ]

  const handleLogout = () => {
    setIsLoggedIn(false)
    setPage('home')
  }

  const handleSave = () => {
    setUser({ ...user, ...formData })
    setEditMode(false)
  }

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Profile header */}
      <div
        className="py-8 mb-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(112,0,0,0.35) 0%, rgba(2,2,73,0.95) 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-5">
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.fullNameAr}
              className="w-20 h-20 rounded-2xl object-cover"
              style={{ border: '3px solid rgba(229,201,153,0.5)' }}
            />
            <button
              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center"
              style={{ background: '#700000' }}
            >
              <Camera size={11} style={{ color: '#e5c999' }} />
            </button>
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-black" style={{ color: '#ffffff' }}>{user.fullNameAr}</h1>
            <p className="text-sm" style={{ color: 'rgba(229,201,153,0.7)' }}>{user.email}</p>
            <div className="flex flex-wrap gap-3 mt-2 text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
              <span style={{ color: '#e5c999' }}>{user.nationalId}</span>
              <span>•</span>
              <span>{user.city}</span>
              <span>•</span>
              <span>{user.employer || 'غير محدد'}</span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all"
            style={{ background: 'rgba(112,0,0,0.3)', color: '#e5c999', border: '1px solid rgba(112,0,0,0.5)' }}
          >
            <LogOut size={14} />
            {t(lang, 'logout')}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar tabs */}
          <div className="lg:col-span-1">
            <div className="glass-card rounded-2xl overflow-hidden">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setProfileTab(tab.id)}
                  className="w-full flex items-center gap-3 px-4 py-4 text-sm text-right transition-all border-b last:border-0"
                  style={{
                    background: profileTab === tab.id ? 'rgba(229,201,153,0.08)' : 'transparent',
                    color: profileTab === tab.id ? '#e5c999' : 'rgba(255,255,255,0.5)',
                    borderColor: 'rgba(229,201,153,0.08)',
                    borderRight: profileTab === tab.id ? '3px solid #e5c999' : '3px solid transparent',
                  }}
                >
                  <tab.icon size={15} />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3">
            {/* ─── MY COURSES ─── */}
            {profileTab === 'my_courses' && (
              <div>
                <h2 className="text-lg font-black mb-5" style={{ color: '#ffffff' }}>{t(lang, 'my_courses')}</h2>
                {enrolledCourses.length === 0 ? (
                  <div className="glass-card rounded-2xl p-10 text-center">
                    <BookOpen size={40} style={{ color: 'rgba(229,201,153,0.3)' }} className="mx-auto mb-3" />
                    <p style={{ color: 'rgba(255,255,255,0.4)' }}>{t(lang, 'no_courses_enrolled')}</p>
                    <button
                      onClick={() => setPage('courses')}
                      className="mt-4 px-6 py-2.5 rounded-xl text-sm font-bold"
                      style={{ background: '#700000', color: '#e5c999' }}
                    >
                      {t(lang, 'nav_courses')}
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-5">
                    {enrolledCourses.map(course => {
                      const progress = 35
                      const completed = 2
                      const total = course.curriculum.reduce((a, u) => a + u.sessions.length, 0)

                      return (
                        <div
                          key={course.id}
                          className="glass-card rounded-2xl overflow-hidden"
                        >
                          {/* Header */}
                          <div className="grid grid-cols-1 sm:grid-cols-3">
                            <div className="relative h-36 sm:h-auto overflow-hidden bg-navy-light">
                              <img src={course.image} alt={course.name[lang]} className="w-full h-full object-cover" />
                              <div className="absolute inset-0" style={{ background: 'rgba(2,2,73,0.5)' }} />
                            </div>
                            <div className="sm:col-span-2 p-4">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <span className="text-xs font-medium" style={{ color: 'rgba(229,201,153,0.6)' }}>{course.number}</span>
                                  <h3 className="font-bold text-sm mt-0.5" style={{ color: '#ffffff' }}>{course.name[lang]}</h3>
                                </div>
                                <span className="badge text-xs flex-shrink-0" style={{ background: 'rgba(229,201,153,0.1)', color: '#e5c999', border: '1px solid rgba(229,201,153,0.3)' }}>
                                  {progress}%
                                </span>
                              </div>

                              {/* Progress */}
                              <div className="mt-3">
                                <div className="flex justify-between text-xs mb-1.5" style={{ color: 'rgba(255,255,255,0.5)' }}>
                                  <span>{t(lang, 'progress')}</span>
                                  <span>{progress}%</span>
                                </div>
                                <div className="progress-bar">
                                  <div className="progress-fill" style={{ width: `${progress}%` }} />
                                </div>
                              </div>

                              {/* Stats */}
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
                                {[
                                  { icon: CheckCircle, label: t(lang, 'completed_units'), value: completed },
                                  { icon: BookOpen, label: t(lang, 'remaining_units'), value: total - completed },
                                  { icon: Clock, label: t(lang, 'time_spent'), value: '4س 30د' },
                                  { icon: Calendar, label: t(lang, 'last_login'), value: '2025-01-20' },
                                ].map(({ icon: Icon, label, value }) => (
                                  <div key={label} className="text-center p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.04)' }}>
                                    <Icon size={11} className="mx-auto mb-0.5" style={{ color: '#e5c999' }} />
                                    <div className="text-xs font-bold" style={{ color: '#ffffff' }}>{value}</div>
                                    <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px' }}>{label}</div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Actions bar */}
                          <div
                            className="px-4 py-3 flex flex-wrap gap-2 border-t"
                            style={{ borderColor: 'rgba(229,201,153,0.1)', background: 'rgba(0,0,0,0.2)' }}
                          >
                            {course.zoomLink && (
                              <a
                                href={course.zoomLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
                                style={{ background: 'rgba(10,53,102,0.8)', color: '#ffffff' }}
                              >
                                <Video size={12} /> {t(lang, 'zoom_link')}
                              </a>
                            )}
                            <button
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
                              style={{ background: 'rgba(229,201,153,0.1)', color: '#e5c999' }}
                            >
                              <BarChart2 size={12} /> {t(lang, 'attend')}
                            </button>
                            <button
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
                              style={{ background: 'rgba(229,201,153,0.1)', color: '#e5c999' }}
                            >
                              <FileText size={12} /> {t(lang, 'test_pre')}
                            </button>
                            <button
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
                              style={{ background: 'rgba(229,201,153,0.1)', color: '#e5c999' }}
                            >
                              <FileText size={12} /> {t(lang, 'test_post')}
                            </button>
                            <button
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
                              style={{ background: 'rgba(229,201,153,0.1)', color: '#e5c999' }}
                            >
                              <Award size={12} /> {t(lang, 'certificate')}
                            </button>
                            <button
                              onClick={() => setShowRating(showRating === course.id ? null : course.id)}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
                              style={{ background: 'rgba(229,201,153,0.1)', color: '#e5c999' }}
                            >
                              <Star size={12} /> التقييم
                            </button>
                          </div>

                          {/* Rating forms */}
                          {showRating === course.id && (
                            <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t" style={{ borderColor: 'rgba(229,201,153,0.1)' }}>
                              <RatingForm label={t(lang, 'rate_instructor')} onSubmit={() => setShowRating(null)} />
                              <RatingForm label={t(lang, 'rate_content')} onSubmit={() => setShowRating(null)} />
                              <RatingForm label={t(lang, 'rate_platform')} onSubmit={() => setShowRating(null)} />
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ─── SUBSCRIPTIONS ─── */}
            {profileTab === 'subscriptions' && (
              <div>
                <h2 className="text-lg font-black mb-5" style={{ color: '#ffffff' }}>{t(lang, 'subscriptions')}</h2>
                <div className="flex flex-col gap-4">
                  {enrolledCourses.map(course => (
                    <div key={course.id} className="glass-card rounded-xl p-4 flex items-center gap-4">
                      <img src={course.image} alt={course.name[lang]} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                      <div className="flex-1">
                        <div className="font-bold text-sm" style={{ color: '#ffffff' }}>{course.name[lang]}</div>
                        <div className="text-xs mt-0.5" style={{ color: 'rgba(229,201,153,0.6)' }}>
                          {course.startDate} — {course.endDate}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-black text-base" style={{ color: '#e5c999' }}>{course.price.toLocaleString()} ر.س</div>
                        <div
                          className="text-xs mt-0.5 px-2 py-0.5 rounded-full"
                          style={{ background: 'rgba(5,80,5,0.3)', color: '#4ade80' }}
                        >
                          مدفوع
                        </div>
                      </div>
                    </div>
                  ))}
                  {enrolledCourses.length === 0 && (
                    <div className="glass-card rounded-2xl p-10 text-center" style={{ color: 'rgba(255,255,255,0.4)' }}>
                      لا توجد اشتراكات حتى الآن
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ─── EDIT PROFILE ─── */}
            {profileTab === 'edit_profile' && (
              <div>
                <h2 className="text-lg font-black mb-5" style={{ color: '#ffffff' }}>{t(lang, 'edit_profile')}</h2>
                <div className="glass-card rounded-2xl p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: t(lang, 'national_id'), key: 'nationalId', dir: 'ltr' as const, readOnly: true },
                      { label: t(lang, 'full_name_ar'), key: 'fullNameAr' },
                      { label: t(lang, 'full_name_en'), key: 'fullNameEn', dir: 'ltr' as const },
                      { label: t(lang, 'phone'), key: 'phone', dir: 'ltr' as const },
                      { label: t(lang, 'email'), key: 'email', dir: 'ltr' as const },
                      { label: t(lang, 'birth_date'), key: 'birthDate' },
                      { label: t(lang, 'nationality'), key: 'nationality' },
                      { label: t(lang, 'city'), key: 'city' },
                      { label: t(lang, 'region'), key: 'region' },
                      { label: t(lang, 'education'), key: 'education' },
                      { label: t(lang, 'specialization'), key: 'specialization' },
                      { label: t(lang, 'graduation_year'), key: 'graduationYear', dir: 'ltr' as const },
                      { label: t(lang, 'employer'), key: 'employer' },
                      { label: t(lang, 'job_title'), key: 'jobTitle' },
                      { label: t(lang, 'years_experience'), key: 'yearsExperience', dir: 'ltr' as const },
                    ].map(({ label, key, dir, readOnly }) => (
                      <div key={key}>
                        <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.7)' }}>{label}</label>
                        <input
                          className="input-field"
                          value={(formData as any)[key] ?? ''}
                          onChange={e => setFormData({ ...formData, [key]: e.target.value })}
                          dir={dir}
                          readOnly={readOnly}
                          style={readOnly ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
                        />
                      </div>
                    ))}

                    {/* Gender */}
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.7)' }}>{t(lang, 'gender')}</label>
                      <div className="flex gap-2">
                        {(['male', 'female'] as const).map(g => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => setFormData({ ...formData, gender: g })}
                            className="flex-1 py-2.5 rounded-lg text-sm font-medium transition-all"
                            style={{
                              background: formData.gender === g ? 'rgba(112,0,0,0.5)' : 'rgba(255,255,255,0.05)',
                              color: formData.gender === g ? '#e5c999' : 'rgba(255,255,255,0.5)',
                              border: formData.gender === g ? '1px solid rgba(229,201,153,0.4)' : '1px solid rgba(255,255,255,0.1)',
                            }}
                          >
                            {g === 'male' ? t(lang, 'male') : t(lang, 'female')}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Documents section */}
                  <div className="mt-6 pt-5 border-t" style={{ borderColor: 'rgba(229,201,153,0.1)' }}>
                    <h4 className="font-bold text-sm mb-4" style={{ color: '#e5c999' }}>المستندات</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        'صورة الهوية',
                        'المؤهل العلمي',
                        'السيرة الذاتية (اختياري)',
                      ].map(doc => (
                        <div
                          key={doc}
                          className="rounded-xl p-4 text-center cursor-pointer transition-all"
                          style={{ border: '2px dashed rgba(229,201,153,0.25)', background: 'rgba(229,201,153,0.03)' }}
                        >
                          <FileText size={24} className="mx-auto mb-2" style={{ color: 'rgba(229,201,153,0.4)' }} />
                          <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{doc}</div>
                          <div className="text-xs mt-1" style={{ color: 'rgba(229,201,153,0.5)' }}>انقر للرفع</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleSave}
                    className="mt-6 w-full py-3 rounded-xl font-bold text-sm transition-all"
                    style={{ background: 'linear-gradient(135deg, #700000, #900000)', color: '#e5c999' }}
                  >
                    {t(lang, 'save')}
                  </button>
                </div>
              </div>
            )}

            {/* ─── SUPPORT ─── */}
            {profileTab === 'support' && (
              <div>
                <h2 className="text-lg font-black mb-2" style={{ color: '#ffffff' }}>{t(lang, 'support_title')}</h2>
                <p className="text-sm mb-5" style={{ color: 'rgba(255,255,255,0.5)' }}>{t(lang, 'support_desc')}</p>
                {ticketSent ? (
                  <div className="glass-card rounded-2xl p-10 text-center">
                    <CheckCircle size={48} style={{ color: '#e5c999' }} className="mx-auto mb-4" />
                    <h3 className="text-lg font-black mb-2" style={{ color: '#ffffff' }}>تم إرسال التذكرة!</h3>
                    <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>سيتواصل معك فريق الدعم خلال 24 ساعة</p>
                    <button
                      onClick={() => setTicketSent(false)}
                      className="mt-4 px-6 py-2 rounded-xl text-sm font-bold"
                      style={{ border: '1px solid rgba(229,201,153,0.4)', color: '#e5c999' }}
                    >
                      إرسال تذكرة أخرى
                    </button>
                  </div>
                ) : (
                  <div className="glass-card rounded-2xl p-6">
                    <div className="flex flex-col gap-4">
                      <div>
                        <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.7)' }}>
                          {t(lang, 'ticket_subject')} *
                        </label>
                        <input
                          className="input-field"
                          value={ticketForm.subject}
                          onChange={e => setTicketForm({ ...ticketForm, subject: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.7)' }}>
                          {t(lang, 'ticket_message')} *
                        </label>
                        <textarea
                          className="input-field"
                          rows={5}
                          value={ticketForm.message}
                          onChange={e => setTicketForm({ ...ticketForm, message: e.target.value })}
                          required
                          style={{ resize: 'vertical' }}
                        />
                      </div>
                      <button
                        onClick={() => { if (ticketForm.subject && ticketForm.message) setTicketSent(true) }}
                        className="flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm"
                        style={{ background: 'linear-gradient(135deg, #700000, #900000)', color: '#e5c999' }}
                      >
                        <Send size={14} />
                        {t(lang, 'submit_ticket')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
