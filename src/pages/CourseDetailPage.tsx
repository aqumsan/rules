import { Clock, Users, BookOpen, Calendar, Award, Star, ChevronDown, ChevronUp, Video, Globe, CheckCircle, ThumbsUp } from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../context'
import { t } from '../i18n'
import { courses, instructors } from '../data'

const courseReviews = [
  {
    id: 1, name: 'خالد العمري',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format',
    rating: 5, date: '12 مارس 2025',
    text: 'دورة ممتازة جداً، الأستاذ شرح بأسلوب واضح ومبسط. استفدت كثيراً وأنهيت الدورة وأنا أستطيع التواصل بجمل صينية أساسية.',
    helpful: 24, verified: true,
  },
  {
    id: 2, name: 'نورة السعيد',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format',
    rating: 5, date: '28 فبراير 2025',
    text: 'أفضل دورة صينية أخذتها على الإطلاق. الشرح ممنهج والتمارين التطبيقية أعانتني على الحفظ بسرعة. أنصح بها بشدة.',
    helpful: 18, verified: true,
  },
  {
    id: 3, name: 'عبدالرحمن الحربي',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&auto=format',
    rating: 4, date: '10 فبراير 2025',
    text: 'محتوى قيّم ومنظم. كنت أتمنى مزيداً من تمارين الاستماع والمحادثة، لكن بشكل عام الدورة رائعة وتستحق الاشتراك.',
    helpful: 11, verified: true,
  },
  {
    id: 4, name: 'منى القحطاني',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format',
    rating: 5, date: '25 يناير 2025',
    text: 'تجربة تعليمية استثنائية! الأستاذ متمكن من المادة ويشجع على المشاركة. سجلت في المستوى الثاني فور إتمام هذه الدورة.',
    helpful: 32, verified: true,
  },
  {
    id: 5, name: 'فيصل الشمري',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&auto=format',
    rating: 4, date: '8 يناير 2025',
    text: 'دورة منظمة ومحكمة. أعجبني نظام التقييم والشهادة في النهاية. سأنتقل للمستوى الثاني حتماً.',
    helpful: 9, verified: false,
  },
  {
    id: 6, name: 'ريم الزهراني',
    avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=80&h=80&fit=crop&auto=format',
    rating: 5, date: '20 ديسمبر 2024',
    text: 'لم أتوقع أن أتعلم الصينية بهذه السرعة! المنهج مصمم بذكاء. شكراً للمعهد والأستاذ على هذا الجهد المميز.',
    helpful: 41, verified: true,
  },
]

export default function CourseDetailPage() {
  const { lang, selectedCourseId, setPage, setShowAuth, isLoggedIn, user } = useApp()
  const [openUnit, setOpenUnit] = useState<number | null>(0)
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'instructor' | 'reviews'>('overview')
  const [helpfulSet, setHelpfulSet] = useState<Set<number>>(new Set())

  const course = courses.find(c => c.id === selectedCourseId) ?? courses[0]
  const instructor = instructors.find(i => i.id === course.instructorId) ?? instructors[0]
  const isEnrolled = user?.enrolledCourses.includes(course.id)

  const typeLabel = {
    presence: t(lang, 'type_presence'),
    'online-sync': t(lang, 'type_online_sync'),
    'online-async': t(lang, 'type_online_async'),
    blended: t(lang, 'type_blended'),
  }[course.type]

  const levelLabel = {
    beginner: t(lang, 'level_beginner'),
    intermediate: t(lang, 'level_intermediate'),
    advanced: t(lang, 'level_advanced'),
    all: t(lang, 'level_all'),
  }[course.level]

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 pt-6 pb-3">
        <div className="flex items-center gap-2 text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
          <button onClick={() => setPage('home')} className="hover:text-gold transition-colors" style={{ color: '#e5c999' }}>
            {t(lang, 'nav_home')}
          </button>
          <span>/</span>
          <button onClick={() => setPage('courses')} style={{ color: 'rgba(229,201,153,0.6)' }}>
            {t(lang, 'nav_courses')}
          </button>
          <span>/</span>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>{course.name[lang]}</span>
        </div>
      </div>

      {/* Hero banner */}
      <div
        className="relative py-10 mb-8 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(112,0,0,0.5) 0%, rgba(22,22,22,0.95) 100%)' }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${course.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.1,
          }}
        />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="badge" style={{ background: 'linear-gradient(135deg, rgba(112, 0, 0, 0.6), rgb(2, 2, 73))', color: '#e5c999' }}>{typeLabel}</span>
              <span className="badge" style={{ background: 'rgba(229,201,153,0.1)', color: '#e5c999', border: '1px solid rgba(229,201,153,0.3)' }}>{levelLabel}</span>
              <span className="badge" style={{ background: 'rgba(229,201,153,0.1)', color: '#e5c999', border: '1px solid rgba(229,201,153,0.3)' }}>{course.number}</span>
            </div>

            <h1 className="text-2xl md:text-4xl font-black mb-3" style={{ color: '#ffffff' }}>
              {course.name[lang]}
            </h1>
            <p className="text-sm mb-4 leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>
              {course.description[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>
              <div className="flex items-center gap-1">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={11} fill={i<=course.rating?'#e5c999':'none'} style={{color:i<=course.rating?'#e5c999':'rgba(229,201,153,0.3)'}} />
                  ))}
                </div>
                <span style={{ color: '#e5c999' }}>{course.rating}</span>
                <span>({course.reviewCount} تقييم)</span>
              </div>
              <span className="flex items-center gap-1"><Users size={12} style={{ color: '#e5c999' }} />{course.enrolled} متدرب</span>
              <span className="flex items-center gap-1"><Clock size={12} style={{ color: '#e5c999' }} />{course.hours} {t(lang, 'hours')}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex border-b mb-6" style={{ borderColor: 'rgba(229,201,153,0.15)' }}>
              {(['overview', 'curriculum', 'instructor', 'reviews'] as const).map(tab => {
                const labels = {
                  overview: t(lang, 'course_details'),
                  curriculum: t(lang, 'course_curriculum'),
                  instructor: t(lang, 'course_instructor'),
                  reviews: `التقييمات (${courseReviews.length})`,
                }
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className="px-4 py-3 text-sm font-semibold transition-all whitespace-nowrap"
                    style={{
                      color: activeTab === tab ? '#e5c999' : 'rgba(255,255,255,0.4)',
                      borderBottom: activeTab === tab ? '2px solid #e5c999' : '2px solid transparent',
                    }}
                  >
                    {labels[tab]}
                  </button>
                )
              })}
            </div>

            {activeTab === 'overview' && (
              <div className="flex flex-col gap-6">
                {/* Details grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {[
                    { icon: Clock, label: t(lang, 'course_hours'), value: `${course.hours} ${t(lang, 'hours')}` },
                    { icon: Calendar, label: t(lang, 'course_start'), value: course.startDate },
                    { icon: Calendar, label: t(lang, 'course_end'), value: course.endDate },
                    { icon: BookOpen, label: t(lang, 'days_word'), value: `${course.days} يوم` },
                    { icon: Users, label: t(lang, 'capacity'), value: `${course.capacity} متدرب` },
                    { icon: Award, label: t(lang, 'course_pass'), value: `${course.minPassGrade}%` },
                  ].map(item => (
                    <div key={item.label} className="glass-card rounded-xl p-3 flex items-start gap-3">
                      <item.icon size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#e5c999' }} />
                      <div>
                        <div className="text-xs mb-0.5" style={{ color: 'rgba(229,201,153,0.6)' }}>{item.label}</div>
                        <div className="text-sm font-bold" style={{ color: '#ffffff' }}>{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Extra details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="glass-card rounded-xl p-4">
                    <h4 className="font-bold text-sm mb-2" style={{ color: '#e5c999' }}>{t(lang, 'course_type')}</h4>
                    <p className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>{typeLabel}</p>
                  </div>
                  <div className="glass-card rounded-xl p-4">
                    <h4 className="font-bold text-sm mb-2" style={{ color: '#e5c999' }}>{t(lang, 'course_language')}</h4>
                    <p className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>{course.language}</p>
                  </div>
                  <div className="glass-card rounded-xl p-4">
                    <h4 className="font-bold text-sm mb-2" style={{ color: '#e5c999' }}>{t(lang, 'course_target')}</h4>
                    <p className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>{course.targetAudience[lang]}</p>
                  </div>
                  <div className="glass-card rounded-xl p-4">
                    <h4 className="font-bold text-sm mb-2" style={{ color: '#e5c999' }}>{t(lang, 'course_prerequisites')}</h4>
                    <p className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>{course.prerequisites[lang]}</p>
                  </div>
                </div>

                {/* Objectives */}
                <div className="glass-card rounded-xl p-5">
                  <h3 className="font-bold mb-4" style={{ color: '#e5c999' }}>{t(lang, 'course_objectives')}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {course.objectives.map((obj, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
                        <CheckCircle size={14} className="flex-shrink-0 mt-0.5" style={{ color: '#e5c999' }} />
                        {obj[lang]}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Outcomes */}
                <div className="glass-card rounded-xl p-5">
                  <h3 className="font-bold mb-4" style={{ color: '#e5c999' }}>{t(lang, 'course_outcomes')}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {course.outcomes.map((out, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
                        <CheckCircle size={14} className="flex-shrink-0 mt-0.5" style={{ color: '#700000' }} />
                        {out[lang]}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'curriculum' && (
              <div className="flex flex-col gap-3">
                <p className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {course.curriculum.length} وحدات تدريبية • {course.curriculum.reduce((acc, u) => acc + u.sessions.length, 0)} جلسة
                </p>
                {course.curriculum.map((unit, i) => (
                  <div key={i} className="glass-card rounded-xl overflow-hidden">
                    <button
                      onClick={() => setOpenUnit(openUnit === i ? null : i)}
                      className="w-full flex items-center justify-between px-5 py-4 text-right transition-colors"
                      style={{ background: openUnit === i ? 'rgba(229,201,153,0.08)' : 'transparent' }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background: '#700000', color: '#e5c999' }}>
                          {i + 1}
                        </div>
                        <span className="font-medium text-sm" style={{ color: '#ffffff' }}>{unit.title[lang]}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs" style={{ color: 'rgba(229,201,153,0.6)' }}>{unit.sessions.length} جلسات</span>
                        {openUnit === i ? <ChevronUp size={15} style={{ color: '#e5c999' }} /> : <ChevronDown size={15} style={{ color: '#e5c999' }} />}
                      </div>
                    </button>
                    {openUnit === i && (
                      <div className="px-5 pb-4 border-t" style={{ borderColor: 'rgba(229,201,153,0.1)' }}>
                        {unit.sessions.map((session, j) => (
                          <div key={j} className="flex items-center gap-3 py-2.5 text-sm border-b last:border-0" style={{ borderColor: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.6)' }}>
                            <Video size={13} style={{ color: 'rgba(229,201,153,0.5)' }} />
                            <span>{session[lang]}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'instructor' && (
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <img
                    src={instructor.photo}
                    alt={instructor.name[lang]}
                    className="w-20 h-20 rounded-2xl object-cover flex-shrink-0"
                    style={{ border: '2px solid rgba(229,201,153,0.4)' }}
                  />
                  <div>
                    <h3 className="font-bold text-lg" style={{ color: '#ffffff' }}>{instructor.name[lang]}</h3>
                    <p className="text-sm mb-3" style={{ color: '#e5c999' }}>{instructor.title[lang]}</p>
                    <div className="flex flex-wrap gap-4 text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
                      <span><strong style={{ color: '#e5c999' }}>{instructor.studentsCount.toLocaleString()}</strong> متدرب</span>
                      <span><strong style={{ color: '#e5c999' }}>{instructor.courses.length}</strong> دورات</span>
                      <span><strong style={{ color: '#e5c999' }}>{instructor.rating}</strong> تقييم</span>
                      <span><strong style={{ color: '#e5c999' }}>{instructor.experience}</strong> سنة خبرة</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm leading-relaxed mt-4" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  {instructor.bio[lang]}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {instructor.specializations.map((s, i) => (
                    <span key={i} className="text-xs px-2 py-1 rounded-lg" style={{ background: 'rgba(229,201,153,0.08)', color: 'rgba(229,201,153,0.7)' }}>
                      {s[lang]}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* ─── REVIEWS TAB ─── */}
            {activeTab === 'reviews' && (
              <div className="flex flex-col gap-5">
                {/* Rating summary bar */}
                <div className="glass-card rounded-2xl p-6">
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    {/* Big number */}
                    <div className="text-center flex-shrink-0">
                      <div className="text-6xl font-black leading-none mb-2" style={{ color: '#e5c999' }}>{course.rating}</div>
                      <div className="flex justify-center gap-0.5 mb-1">
                        {[1,2,3,4,5].map(i => (
                          <Star key={i} size={15}
                            fill={i <= Math.round(course.rating) ? '#e5c999' : 'none'}
                            style={{ color: i <= Math.round(course.rating) ? '#e5c999' : 'rgba(229,201,153,0.25)' }}
                          />
                        ))}
                      </div>
                      <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{course.reviewCount} تقييم</div>
                    </div>
                    {/* Bars */}
                    <div className="flex-1 w-full flex flex-col gap-2">
                      {([5,4,3,2,1] as const).map(s => {
                        const pcts: Record<number,number> = {5:68,4:22,3:7,2:2,1:1}
                        return (
                          <div key={s} className="flex items-center gap-2.5">
                            <div className="flex items-center gap-1 w-6 flex-shrink-0 text-xs" style={{ color: 'rgba(229,201,153,0.7)' }}>
                              {s} <Star size={9} fill="#e5c999" style={{ color: '#e5c999' }} />
                            </div>
                            <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.07)' }}>
                              <div className="h-full rounded-full" style={{ width: `${pcts[s]}%`, background: 'linear-gradient(90deg,#c9a96e,#e5c999)' }} />
                            </div>
                            <span className="text-xs w-8 flex-shrink-0" style={{ color: 'rgba(255,255,255,0.4)' }}>{pcts[s]}%</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* Individual reviews */}
                {courseReviews.map(review => (
                  <div key={review.id} className="glass-card rounded-2xl p-5 border-gold-hover">
                    {/* Header: avatar + name + stars + date */}
                    <div className="flex items-start gap-3 mb-3">
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="w-11 h-11 rounded-full object-cover flex-shrink-0"
                        style={{ border: '2px solid rgba(229,201,153,0.3)' }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-0.5">
                          <span className="font-bold text-sm" style={{ color: '#ffffff' }}>{review.name}</span>
                          {review.verified && (
                            <span className="text-xs px-1.5 py-0.5 rounded-full" style={{ background: 'rgba(74,222,128,0.1)', color: '#4ade80', fontSize: '10px' }}>
                              ✓ متحقق
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <div className="flex gap-0.5">
                            {[1,2,3,4,5].map(i => (
                              <Star key={i} size={12}
                                fill={i <= review.rating ? '#e5c999' : 'none'}
                                style={{ color: i <= review.rating ? '#e5c999' : 'rgba(229,201,153,0.2)' }}
                              />
                            ))}
                          </div>
                          <span className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
                            <Calendar size={10} className="inline ml-1" />
                            {review.date}
                          </span>
                        </div>
                      </div>
                    </div>
                    {/* Review text */}
                    <p className="text-sm leading-relaxed mb-3" style={{ color: 'rgba(255,255,255,0.65)' }}>
                      {review.text}
                    </p>
                    {/* Helpful button */}
                    <button
                      onClick={() => setHelpfulSet(prev => {
                        const next = new Set(prev)
                        next.has(review.id) ? next.delete(review.id) : next.add(review.id)
                        return next
                      })}
                      className="flex items-center gap-1.5 text-xs transition-all py-1.5 px-3 rounded-lg"
                      style={{
                        background: helpfulSet.has(review.id) ? 'rgba(229,201,153,0.12)' : 'transparent',
                        color: helpfulSet.has(review.id) ? '#e5c999' : 'rgba(255,255,255,0.35)',
                        border: `1px solid ${helpfulSet.has(review.id) ? 'rgba(229,201,153,0.3)' : 'rgba(255,255,255,0.08)'}`,
                      }}
                    >
                      <ThumbsUp size={12} fill={helpfulSet.has(review.id) ? '#e5c999' : 'none'} />
                      مفيد ({review.helpful + (helpfulSet.has(review.id) ? 1 : 0)})
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar - enrollment card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div
                className="rounded-2xl overflow-hidden"
               style={{
  
  border: '1px solid rgba(229,201,153,0.25)',
  borderTop: '2px solid rgba(229,201,153,0.4)',
  boxShadow: '0 20px 60px rgba(0,0,0,0.5)'
}}
              >
                {/* Course image */}
                <div className="relative h-44 overflow-hidden">
                  <img src={course.image} alt={course.name[lang]} className="w-full h-full object-cover" />
<div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(2, 2, 73, 0.9) 0%, rgba(112, 0, 0, 0.2) 50%, transparent 100%)' }} />
                </div>

                <div className="p-5">
                  {/* Price */}
                  <div className="mb-4">
                    <div className="text-3xl font-black" style={{ color: '#e5c999' }}>
                      {course.price.toLocaleString()} <span className="text-base">ر.س</span>
                    </div>
                    <div className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>السعر الكامل للدورة</div>
                  </div>

                  {isEnrolled ? (
                    <div className="mb-4">
                      <div
                        className="flex items-center gap-2 p-3 rounded-xl mb-3"
                        style={{ background: 'rgba(229,201,153,0.1)', border: '1px solid rgba(229,201,153,0.3)' }}
                      >
                        <CheckCircle size={16} style={{ color: '#e5c999' }} />
                        <span className="text-sm font-medium" style={{ color: '#e5c999' }}>أنت مسجل في هذه الدورة</span>
                      </div>
                      {course.zoomLink && (
                        <a
                          href={course.zoomLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-gold flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm transition-all"
                        >
                          <Video size={16} />
                          {t(lang, 'zoom_link')}
                        </a>
                      )}
                    </div>
                  ) : (
                    <button
                      onClick={() => { isLoggedIn ? setPage('payment') : setShowAuth('register') }}
                      className="w-full py-3.5 rounded-xl font-bold text-base transition-all mb-3 btn-gold"
                    >
                      {t(lang, 'enroll_now')}
                    </button>
                  )}

                  {/* Course quick facts */}
                  <div className="flex flex-col gap-2 text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>
                    {[
                      { icon: Clock, label: `${course.hours} ${t(lang, 'hours')}` },
                      { icon: Calendar, label: `يبدأ ${course.startDate}` },
                      { icon: Users, label: `${course.enrolled}/${course.capacity} ${t(lang, 'enrolled')}` },
                      { icon: Globe, label: course.language },
                      { icon: Award, label: `${t(lang, 'course_pass')}: ${course.minPassGrade}%` },
                    ].map(({ icon: Icon, label }) => (
                      <div key={label} className="flex items-center gap-2.5 py-1.5 border-b" style={{ borderColor: 'rgba(229,201,153,0.08)' }}>
                        <Icon size={13} style={{ color: '#e5c999' }} />
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
