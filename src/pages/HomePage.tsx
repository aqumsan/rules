import { Star, Clock, Users, BookOpen, Award, ChevronLeft, ChevronRight, Play, ArrowLeft, CheckCircle } from 'lucide-react'
import { useApp } from '../context'
import { t } from '../i18n'
import { courses, instructors, blogPosts, testimonials, siteStats } from '../data'
import { useState } from 'react'
import img5 from '../imports/4.png';
import heroVideo from '../imports/introdation.mp4'

function StarRating({ rating }: { rating: number }) {
    return (
        <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map(i => (
                <Star
                    key={i}
                    size={12}
                    fill={i <= rating ? '#e5c999' : 'none'}
                    style={{ color: i <= rating ? '#e5c999' : 'rgba(229,201,153,0.3)' }}
                />
            ))}
        </div>
    )
}



 function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      style={{
        height: '20px',
        backgroundImage: `
          linear-gradient(90deg, transparent, rgba(229,201,153,0.45) 12%, rgba(229,201,153,0.45) 88%, transparent),
          url(${img5})
        `,
        backgroundRepeat: 'no-repeat, repeat-x',
        backgroundPosition: 'center, center',
        backgroundSize: '100% 1px, 41px 43px',
        opacity: 0.85,
      }}
    />
  )
}


function OrnateBorderSmall() {
  return (
    <div
      aria-hidden="true"
      style={{
        height: '12px',
        backgroundImage: `
          linear-gradient(90deg, transparent, rgba(229,201,153,0.45) 12%, rgba(229,201,153,0.45) 88%, transparent),
          url(${img5})
        `,
        backgroundRepeat: 'no-repeat, repeat-x',
        backgroundPosition: 'center, center',
        backgroundSize: '100% 1px, 22px 24px',
        opacity: 0.85,
      }}
    />
  )
}

function CourseCard({ course, onView, onEnroll }: {
    course: typeof courses[0]
    onView: () => void
    onEnroll: () => void
}) {
    const { lang } = useApp()
    const typeLabels = {
        presence: { label: t(lang, 'type_presence'), color: 'var(--color-crimson)' },
        'online-sync': { label: t(lang, 'type_online_sync'), color: 'var(--color-blue)' },
        'online-async': { label: t(lang, 'type_online_async'), color: 'var(--color-charcoal)' },
        blended: { label: t(lang, 'type_blended'), color: 'var(--color-gold-dark)' },
    }
    const typeInfo = typeLabels[course.type]
    const fillPct = Math.round((course.enrolled / course.capacity) * 100)

    return (
        <div
            className="rounded-2xl overflow-hidden card-hover border-gold-hover flex flex-col"
            style={{  background: 'rgba(229,201,153,0.05)', border: '1px solid rgba(229,201,153,0.12)', borderTop: '2px solid rgba(229,201,153,0.45)' }}
        >
            {/* Image */}
            <div className="relative h-44 overflow-hidden bg-navy-light">
                <img
                    src={course.image}
                    alt={course.name[lang]}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(2, 2, 73, 0.9) 0%, rgba(112, 0, 0, 0.2) 50%, transparent 100%)' }} />
                <div className="absolute top-3 right-3">
          <span
              className="badge text-white text-xs"
              style={{ background: '#020249', opacity: 0.9 }}
          >
            {typeInfo.label}
          </span>
                </div>
                <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                    <StarRating rating={Math.round(course.rating)} />
                    <span className="text-xs font-medium" style={{ color: '#e5c999' }}>{course.rating}</span>
                </div>
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col gap-3 flex-1">
                <div>
          <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ background: '#020249', color: '#fff' }}>
            {course.number}
          </span>
                </div>
                <h3 className="font-bold text-sm leading-snug" style={{ color: '#ffffff' }}>
                    {course.name[lang]}
                </h3>
                <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    {course.description[lang]}
                </p>

                <div className="flex items-center gap-4 text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
          <span className="flex items-center gap-1">
            <Clock size={11} style={{ color: '#e5c999' }} />
              {course.hours} {t(lang, 'hours')}
          </span>
                    <span className="flex items-center gap-1">
            <Users size={11} style={{ color: '#e5c999' }} />
                        {course.enrolled}/{course.capacity}
          </span>
                    <span className="flex items-center gap-1">
            <BookOpen size={11} style={{ color: '#e5c999' }} />
                        {course.days} {t(lang, 'days_word')}
          </span>
                </div>

                {/* Capacity bar */}
                <div>
                    <div className="flex justify-between text-xs mb-1" style={{ color: 'rgba(255,255,255,0.4)' }}>
                        <span>{t(lang, 'enrolled')}: {course.enrolled}</span>
                        <span>{fillPct}%</span>
                    </div>
                    <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${fillPct}%` }} />
                    </div>
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between mt-auto pt-2">
                    <div>
                        <div className="text-lg font-bold" style={{ color: '#e5c999' }}>
                            {course.price.toLocaleString('ar-SA')} ر.س
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={onView}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                            style={{ border: '1px solid rgba(229,201,153,0.3)', color: '#e5c999' }}
                        >
                            {t(lang, 'view_details')}
                        </button>
                        <button
                            onClick={onEnroll}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
                            style={{ background: '#020249', color: 'rgb(139, 193, 240)',border:'1px solid rgba(30, 77, 123, 0.5)' }}
                        >
                            {t(lang, 'enroll_now')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

function InstructorCard({ instructor }: { instructor: typeof instructors[0] }) {
    const { lang, setPage } = useApp()

    return (
        <div
            className="glass-card rounded-2xl overflow-hidden card-hover text-center p-6 flex flex-col items-center gap-3"
            style={{ borderTop: '2px solid rgba(229,201,153,0.35)' }}
        >
            <div className="relative">
                <img
                    src={instructor.photo}
                    alt={instructor.name[lang]}
                    className="w-20 h-20 rounded-full object-cover"
                    style={{ border: '3px solid rgba(229,201,153,0.4)' }}
                />
                <div
                    className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ background: '#700000', border: '2px solid var(--color-charcoal)' }}
                >
                    <Award size={11} style={{ color: '#e5c999' }} />
                </div>
            </div>
            <div>
                <h3 className="font-bold text-sm" style={{ color: '#ffffff' }}>{instructor.name[lang]}</h3>
                <p className="text-xs mt-0.5 leading-snug" style={{ color: 'rgba(229,201,153,0.7)' }}>{instructor.title[lang]}</p>
            </div>
            <div className="flex gap-4 text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
                <div className="text-center">
                    <div className="font-bold text-sm" style={{ color: '#e5c999' }}>{instructor.studentsCount.toLocaleString()}</div>
                    <div>{t(lang, 'students')}</div>
                </div>
                <div className="text-center">
                    <div className="font-bold text-sm" style={{ color: '#e5c999' }}>{instructor.courses.length}</div>
                    <div>{t(lang, 'courses_count')}</div>
                </div>
                <div className="text-center">
                    <div className="font-bold text-sm" style={{ color: '#e5c999' }}>{instructor.rating}</div>
                    <div>{t(lang, 'rating')}</div>
                </div>
            </div>
            <div className="flex gap-1 justify-center">
                {instructor.specializations.slice(0, 2).map((s, i) => (
                    <span key={i} className="text-xs px-2 py-0.5 rounded-full" style={{ background: '#020249', color: 'rgba(229,201,153,0.7)' }}>
        {s[lang]}
      </span>
                ))}
            </div>
            <button
                onClick={() => setPage('instructors')}
                className="mt-1 px-4 py-2 rounded-lg text-xs font-medium transition-all w-full btn-outline"
            >
                {t(lang, 'view_profile')}
            </button>
        </div>
    )
}

export default function HomePage() {
    const { lang, setPage, setSelectedCourseId, setShowAuth, isLoggedIn } = useApp()
    const [testimonialIdx, setTestimonialIdx] = useState(0)
  const CARDS_PER_VIEW = 3
const [testimonialPage, setTestimonialPage] = useState(0)
const totalTestimonialPages = Math.ceil(testimonials.length / CARDS_PER_VIEW)
const currentTestimonials = testimonials.slice(
  testimonialPage * CARDS_PER_VIEW,
  testimonialPage * CARDS_PER_VIEW + CARDS_PER_VIEW
)
const prevTestimonialPage = () => setTestimonialPage(p => (p > 0 ? p - 1 : totalTestimonialPages - 1))
const nextTestimonialPage = () => setTestimonialPage(p => (p < totalTestimonialPages - 1 ? p + 1 : 0))

    const latestCourses = courses.slice(0, 6)
    const latestBlogs = blogPosts.slice(0, 3)

    const handleEnroll = (courseId: string) => {
        setSelectedCourseId(courseId)
        if (!isLoggedIn) {
            setShowAuth('register')
        } else {
            setPage('payment')
        }
    }

   

    return (
        <div>
            {/* ─── HERO ─── */}
          <section
    className="relative min-h-screen flex items-center overflow-hidden"
    style={{ background: '#3d0a0a' }}
>
    {/* Background image */}
    <div
        className="absolute inset-0"
        style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1518982074995-47ce824cea56?w=1920&h=1080&fit=crop&auto=format)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        }}
    />
    {/* Overlay */}
    <div className="absolute inset-0 hero-overlay" />
    {/* Decorative Chinese character */}
    <div
        className="absolute left-8 top-1/2 -translate-y-1/2 font-chinese text-[18rem] font-bold pointer-events-none select-none opacity-5 hidden xl:block"
        style={{ color: '#e5c999', lineHeight: 1 }}
    >
        汉
    </div>
    {/* Decorative orbs */}
    <div
        className="absolute top-1/4 right-1/3 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(112,0,0,0.25) 0%, transparent 70%)' }}
    />

    <div className="relative z-10 max-w-7xl mx-auto px-4 pt-32 pb-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">

            {/* ── النص (يمين تلقائياً بـ RTL) ── */}
            <div>
                <div
                    className="rounded-3xl p-8 md:p-12"
                    style={{
                        background: 'rgba(0,0,0,0.25)',
                        backdropFilter: 'blur(20px)',
                        WebkitBackdropFilter: 'blur(20px)',
                        border: '1px solid rgba(229,201,153,0.15)',
                        boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
                    }}
                >
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 animate-fade-in-up" style={{ background: 'rgba(229,201,153,0.12)', border: '1px solid rgba(229,201,153,0.3)' }}>
                        <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#e5c999' }} />
                        <span className="text-xs font-medium" style={{ color: '#e5c999' }}>المنصة التعليمية السعودية المتخصصة في الصينية</span>
                        <span className="font-chinese text-xs" style={{ color: 'rgba(229,201,153,0.6)' }}>汉语平台</span>
                    </div>

                    {/* Main heading */}
                    <h1 className="text-4xl md:text-5xl font-black leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        <span style={{ color: '#ffffff' }}>ابدأ رحلتك في </span>
                        <br />
                        <span className="text-gold-animated">تعلم اللغة الصينية</span>
                    </h1>

                    <p className="text-base md:text-lg mb-8 leading-relaxed animate-fade-in-up" style={{ color: 'rgba(255,255,255,0.65)', animationDelay: '0.2s' }}>
                        {t(lang, 'hero_subtitle')}
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-wrap gap-3 mb-12 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                        <button
                            onClick={() => setShowAuth('register')}
                            className="px-8 py-4 rounded-xl font-bold text-base transition-all flex items-center gap-2"
                            style={{ background: '#020249', color: '#e5c999', boxShadow: '0 8px 32px rgba(112,0,0,0.5)' }}
                        >
                            <Play size={16} fill="#e5c999" />
                            {t(lang, 'hero_cta_register')}
                        </button>
                        <button
                            onClick={() => setPage('courses')}
                            className="px-8 py-4 rounded-xl font-bold text-base transition-all"
                            style={{ background: 'rgb(229, 201, 153)', color: 'rgb(2, 2, 73)', border: '1px solid rgb(229, 201, 153)' }}
                        >
                            {t(lang, 'hero_cta_courses')}
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="flex flex-wrap gap-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                        {[
                            { value: `${siteStats.students.toLocaleString()}+`, label: t(lang, 'hero_stats_students') },
                            { value: `${siteStats.courses}+`, label: t(lang, 'hero_stats_courses') },
                            { value: `${siteStats.instructors}+`, label: t(lang, 'hero_stats_instructors') },
                            { value: `${siteStats.satisfaction}%`, label: t(lang, 'hero_stats_satisfaction') },
                        ].map(stat => (
                            <div key={stat.label} className="text-center">
                                <div className="text-2xl font-black" style={{ color: '#e5c999' }}>{stat.value}</div>
                                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── الفيديو (يسار تلقائياً بـ RTL) ── */}
           {/* ── الفيديو (يسار تلقائياً بـ RTL) ── */}
<div className="hidden lg:flex flex-col relative">

    <div
        className="relative rounded-3xl overflow-hidden w-full flex-1"
        style={{
            border: '2px solid rgba(229,201,153,0.3)',
            boxShadow: '0 30px 80px rgba(0,0,0,0.55), 0 0 60px rgba(229,201,153,0.08)',
        }}
    >
        <video
            src={heroVideo}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
        />
        <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(to top, rgba(20,0,0,0.55) 0%, transparent 40%, rgba(20,0,0,0.15) 100%)' }}
        />
        <div
            className="absolute inset-2 rounded-2xl pointer-events-none"
            style={{ border: '1px solid rgba(229,201,153,0.25)' }}
        />
    </div>

    {/* بطاقة عائمة أسفل الفيديو */}
    <div
        className="rounded-2xl px-8 py-5 text-center -mt-12 mx-10 relative z-10 "
        style={{
            background: 'rgb(2, 2, 73)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(229,201,153,0.25)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
        }}
    >
        <div className="font-chinese text-4xl font-bold mb-1" style={{ color: '#e5c999' }}>汉语</div>
        <div className="text-xs" style={{ color: 'rgba(255,255,255,0.55)' }}>اكتشف رحلتك مع اللغة الصينية</div>
    </div>

    {/* بادج مباشر متحرك */}
    <div
        className="absolute -right-3 top-6 rounded-2xl px-4 py-2.5 flex items-center gap-2"
        style={{
            background: 'rgba(2,2,73,0.85)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(229,201,153,0.3)',
        }}
    >
        <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#e5c999' }} />
        <span className="text-xs font-bold" style={{ color: '#e5c999' }}>تجربة حقيقية</span>
    </div>

</div>

        </div>
    </div>

    {/* Scroll indicator */}
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 flex justify-center pt-2" style={{ borderColor: 'rgba(229,201,153,0.4)' }}>
            <div className="w-1 h-2 rounded-full" style={{ background: '#e5c999' }} />
        </div>
    </div>
</section>
<SectionDivider />
            <section className="py-20 bg-chinese-pattern">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 mb-4">
                                <div className="h-px w-12" style={{ background: '#e5c999' }} />
                                <span className="text-xs font-medium tracking-widest uppercase" style={{ color: '#e5c999' }}>
                  {t(lang, 'section_about')}
                </span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-black mb-6" style={{ color: '#ffffff' }}>
                                منصة معهد لسان الشرق للغة الصينية
                                <br />
                                <span className="text-gold-gradient">بوابتك إلى الصين</span>
                            </h2>
                            <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>
                                هان يوي هي أول منصة تعليمية سعودية متخصصة بشكل كامل في تعليم اللغة الصينية (الماندرين)، تأسست لتلبية الطلب المتزايد على الكفاءات اللغوية الصينية في المملكة العربية السعودية في ظل الشراكة الاستراتيجية المتنامية بين البلدين.
                            </p>

                       
                          
<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
    {[
        { title: t(lang, 'about_mission'), text: 'نشر اللغة الصينية وتمكين السعوديين من التواصل مع الحضارة الصينية' },
        { title: t(lang, 'about_vision'), text: 'أن نكون المنصة العربية الأولى في تعليم اللغة الصينية بحلول 2030' },
        { title: t(lang, 'about_goals'), text: 'تدريب 10,000 متدرب وإنتاج 50 وأكثر مندورة معتمدة بحلول 2027' },
    ].map(item => (
        <div
            key={item.title}
            className="rounded-xl overflow-hidden glass-card"
            style={{
                borderLeft: '1px solid rgba(229,201,153,0.2)',
                borderRight: '1px solid rgba(229,201,153,0.2)',
            }}
        >
            <SectionDivider />
            <div className="p-4">
                <h4 className="font-bold text-sm mb-2" style={{ color: '#e5c999' }}>{item.title}</h4>
                <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{item.text}</p>
            </div>
            <SectionDivider />
        </div>
    ))}
</div>
                     <button
                                onClick={() => setPage('about')}
                                className="flex items-center gap-2 text-sm font-medium transition-all"
                                style={{ color: '#8bc1f0' }}
                            >
                                <span>اعرف المزيد عنا</span>
                                <ArrowLeft size={14} />
                            </button>
                        </div>
                        {/* Image collage */}
                        <div className="relative h-96 lg:h-auto">
                            <div className="grid grid-cols-2 gap-3 h-full">
                                <div className="flex flex-col gap-3">
                                    <div className="rounded-2xl overflow-hidden h-48 bg-navy-light">
                                        <img
                                            src="https://images.unsplash.com/photo-1636202339022-7d67f7447e3a?w=400&h=300&fit=crop&auto=format"
                                            alt="Chinese learning classroom"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div
                                        className="rounded-2xl p-5 flex-1 flex flex-col justify-center items-center text-center"
                                        style={{ background: '#020249', border: '1px solid #020249' }}
                                    >
                                        <div className="font-chinese text-4xl font-bold mb-2" style={{ color: '#e5c999' }}>你好</div>
                                        <div className="text-xs" style={{ color: 'rgba(229,201,153,0.7)' }}>Nǐ hǎo - مرحباً</div>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-3 mt-6">
                                    <div
                                        className="rounded-2xl p-5 flex flex-col justify-center items-center text-center"
                                        style={{ background: '#020249', border: '1px solid #020249' }}
                                    >
                                        <div className="text-3xl font-black" style={{ color: '#e5c999' }}>{siteStats.satisfaction}%</div>
                                        <div className="text-xs mt-1" style={{ color: 'rgba(229,201,153,0.7)' }}>نسبة رضا المتدربين</div>
                                    </div>
                                    <div className="rounded-2xl overflow-hidden flex-1 bg-navy-light">
                                        <img
                                            src="https://images.unsplash.com/photo-1675298756751-61fd771e498d?w=400&h=300&fit=crop&auto=format"
                                            alt="Chinese characters"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
          <SectionDivider />
            {/* ─── COURSES SECTION ─── */}
            <section className="py-20" style={{ background: 'rgba(100,10,10,0.95)' }}>
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-end justify-between mb-10">
                        <div>
                            <div className="inline-flex items-center gap-2 mb-3">
                                <div className="h-px w-12" style={{ background: '#e5c999' }} />
                                <span className="text-xs font-medium tracking-widest uppercase" style={{ color: '#e5c999' }}>
                  {t(lang, 'section_courses')}
                </span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-black" style={{ color: 'rgb(229, 201, 153)' }}>
                                {t(lang, 'courses_title')}
                            </h2>
                        </div>
                        <button
                            onClick={() => setPage('courses')}
                            className="hidden md:flex items-center gap-2 text-sm font-medium transition-all"
                            style={{ color: '#8bc1f0' }}
                        >
                            <span>عرض الكل</span>
                            <ArrowLeft size={14} />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {latestCourses.map(course => (
                            <CourseCard
                                key={course.id}
                                course={course}
                                onView={() => { setSelectedCourseId(course.id); setPage('course-detail') }}
                                onEnroll={() => handleEnroll(course.id)}
                            />
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <button
                            onClick={() => setPage('courses')}
                            className="px-8 py-3 rounded-xl font-bold text-sm transition-all"
                            style={{ border: '1px solid #020249', color: '#ff', background: '#020249' }}
                        >
                            {t(lang, 'load_more')}
                        </button>
                    </div>
                </div>
            </section>

 <SectionDivider />

            {/* ─── INSTRUCTORS SECTION ─── */}
            <section className="py-20 bg-chinese-pattern">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-end justify-between mb-10">
<div>
    <div className="inline-flex items-center gap-2 mb-3">
        <div className="h-px w-12" style={{ background: '#e5c999' }} />
        <span className="text-xs font-medium tracking-widest uppercase" style={{ color: '#e5c999' }}>
        {t(lang, 'section_instructors')}
        </span>
    </div>
    <h2 className="text-3xl md:text-4xl font-black" style={{ color: 'rgb(229, 201, 153)' }}>
     {t(lang, 'instructors_title')}
    </h2>
</div>
<button
        onClick={() => setPage('courses')}
className="hidden md:flex items-center gap-2 text-sm font-medium transition-all"
style={{ color: '#8bc1f0' }}
>
<span>عرض الكل</span>
<ArrowLeft size={14} />
</button>
</div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                        {instructors.map(inst => (
                            <InstructorCard key={inst.id} instructor={inst} />
                        ))}
                    </div>
                </div>
            </section>


 <SectionDivider />
            {/* ─── BLOG SECTION ─── */}
            <section className="py-20" style={{ background: 'rgba(100,10,10,0.95)' }}>
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-end justify-between mb-10">
                        <div>
                            <div className="inline-flex items-center gap-2 mb-3">
                                <div className="h-px w-12" style={{ background: '#e5c999' }} />
                                <span className="text-xs font-medium tracking-widest uppercase" style={{ color: '#e5c999' }}>
                  {t(lang, 'section_news')}
                </span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-black" style={{ color: 'rgb(229, 201, 153)' }}>
                                {t(lang, 'blog_title')}
                            </h2>
                        </div>
                        <button
                            onClick={() => setPage('blog')}
                            className="hidden md:flex items-center gap-2 text-sm font-medium"
                            style={{ color: '#e5c999' }}
                        >
                            <span>عرض الكل</span>
                            <ArrowLeft size={14} />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {latestBlogs.map((post, idx) => (
                            <div
                                key={post.id}
                                className={`rounded-2xl overflow-hidden card-hover border-gold-hover ${idx === 0 ? 'md:row-span-1' : ''}`}
                                style={{ background: 'rgba(229,201,153,0.05)', border: '1px solid rgba(229,201,153,0.22)', borderTop: '2px solid rgba(229,201,153,0.45)' }}
                            >
                                <div className="relative h-44 overflow-hidden bg-navy-light">
                                    <img src={post.image} alt={post.title[lang]} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(2, 2, 73, 0.9) 0%, rgba(112, 0, 0, 0.2) 50%, transparent 100%)' }} />
                                    <div className="absolute top-3 right-3">
                    <span className="badge text-white text-xs" style={{ background: '#020249' }}>
                      {post.category[lang]}
                    </span>
                                    </div>
                                </div>
                                <div className="p-4">
                                    <div className="flex items-center gap-2 mb-2 text-xs" style={{ color: 'rgba(229,201,153,0.6)' }}>
                                        <span>{post.author}</span>
                                        <span>•</span>
                                        <span>{post.date}</span>
                                        <span>•</span>
                                        <span>{post.readTime} دقائق</span>
                                    </div>
                                    <h3 className="font-bold text-sm leading-snug mb-2" style={{ color: '#ffffff' }}>
                                        {post.title[lang]}
                                    </h3>
                                    <p className="text-xs leading-relaxed mb-3 line-clamp-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                                        {post.excerpt[lang]}
                                    </p>
                                    <button
                                        onClick={() => setPage('blog')}
                                        className="text-xs font-medium transition-colors flex items-center gap-1"
                                        style={{ color: '#e5c999' }}
                                    >
                                        {t(lang, 'read_more')}
                                        <ArrowLeft size={12} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

 <SectionDivider />
            {/* ─── TESTIMONIALS ─── */}
    {/* ─── TESTIMONIALS ─── */}
<section className="py-20 bg-chinese-pattern relative overflow-hidden">
  <div className="absolute inset-0 pointer-events-none">
    <div
      className="font-chinese text-[20rem] font-bold absolute -left-16 top-1/2 -translate-y-1/2 select-none"
      style={{ color: 'rgba(229,201,153,0.03)' }}
    >
      好
    </div>
  </div>

  <div className="max-w-6xl mx-auto px-4 relative z-10">

    {/* Header */}
    <div className="text-center mb-12">
      <div className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full" style={{ background: 'rgba(229,201,153,0.08)', border: '1px solid rgba(229,201,153,0.2)' }}>
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#020249' }} />
        <span className="font-chinese text-sm" style={{ color: '#e5c999' }}>学员评价</span>
        <span className="text-xs" style={{ color: 'rgba(229,201,153,0.7)' }}>آراء متدربينا</span>
      </div>
      <h2 className="text-3xl md:text-4xl font-black" style={{ color: '#ffffff' }}>
        {t(lang, 'testimonials_title')}
      </h2>
    </div>

    {/* Cards Grid — 3 بالعرض الواحد */}
    <div className="relative">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {currentTestimonials.map((tItem, i) => {
          const isFeatured = i === 1 && currentTestimonials.length === 3
          return (
            <div
              key={tItem.name + i}
              className="relative rounded-2xl p-6 flex flex-col card-hover transition-all"
              style={{
                background: isFeatured ? 'rgba(229,201,153,0.07)' : 'rgba(255,255,255,0.04)',
                border: isFeatured ? '1px solid rgba(229,201,153,0.35)' : '1px solid rgba(229,201,153,0.12)',
                borderTop: isFeatured ? '3px solid rgba(229,201,153,0.7)' : '2px solid rgba(229,201,153,0.25)',
                boxShadow: isFeatured ? '0 20px 50px rgba(0,0,0,0.35)' : '0 10px 25px rgba(0,0,0,0.15)',
                transform: isFeatured ? 'translateY(-10px)' : 'none',
              }}
            >
              {/* بادج أزرق على الكارت المميز */}
              {isFeatured && (
                <div
                  className="absolute -top-3 right-6 px-3 py-1 rounded-full text-xs font-bold"
                  style={{ background: '#020249', color: '#8bc1f0', border: '1px solid rgba(139,193,240,0.4)' }}
                >
                  الأكثر تميزاً
                </div>
              )}

              {/* أيقونة الاقتباس بدائرة زرقاء */}
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center mb-3"
                style={{ background: '#020249' }}
              >
                <span className="text-lg font-serif" style={{ color: '#8bc1f0', lineHeight: 1 }}>"</span>
              </div>

              <p
                className="text-sm leading-relaxed mb-5 flex-1"
                style={{ color: 'rgba(255,255,255,0.7)' }}
              >
                {tItem.text[lang]}
              </p>

              <div className="flex items-center gap-3 pt-4" style={{ borderTop: '1px solid rgba(229,201,153,0.1)' }}>
                <img
                  src={tItem.avatar}
                  alt={tItem.name}
                  className="w-11 h-11 rounded-full object-cover flex-shrink-0"
                  style={{ border: isFeatured ? '2px solid #020249' : '2px solid rgba(229,201,153,0.4)' }}
                />
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm truncate" style={{ color: '#ffffff' }}>{tItem.name}</div>
                  <div className="text-xs truncate" style={{ color: 'rgba(229,201,153,0.6)' }}>{tItem.course[lang]}</div>
                </div>
                <StarRating rating={tItem.rating} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Navigation arrows */}
      {totalTestimonialPages > 1 && (
        <>
          <button
            onClick={prevTestimonialPage}
            className="hidden md:flex absolute -right-14 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full items-center justify-center transition-all"
            style={{ background: '#020249', border: '1px solid rgba(139,193,240,0.4)', color: '#8bc1f0' }}
          >
            <ChevronRight size={18} />
          </button>
          <button
            onClick={nextTestimonialPage}
            className="hidden md:flex absolute -left-14 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full items-center justify-center transition-all"
            style={{ background: '#020249', border: '1px solid rgba(139,193,240,0.4)', color: '#8bc1f0' }}
          >
            <ChevronLeft size={18} />
          </button>
        </>
      )}
    </div>

    {/* Dots */}
    {totalTestimonialPages > 1 && (
      <div className="flex justify-center gap-1.5 mt-8">
        {Array.from({ length: totalTestimonialPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setTestimonialPage(i)}
            className="h-2 rounded-full transition-all"
            style={{
              background: i === testimonialPage ? '#020249' : 'rgba(229,201,153,0.3)',
              width: i === testimonialPage ? '24px' : '8px',
            }}
          />
        ))}
      </div>
    )}
  </div>
</section>
 <SectionDivider />
            {/* ─── CTA BANNER ─── */}
           <section
    className="py-16 relative overflow-hidden"
    style={{ background: 'linear-gradient(135deg, #700000 0%, #500000 55%, var(--color-charcoal) 100%)' }}
>
    <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(229,201,153,0.08) 0%, transparent 60%)' }} />

    <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <div className="font-chinese text-lg mb-3" style={{ color: 'rgba(229,201,153,0.7)' }}>开始您的旅程</div>

        <h2 className="text-3xl md:text-5xl font-black mb-4" style={{ color: '#ffffff' }}>
            هل أنت مستعد للبدء؟
        </h2>

        <p className="text-sm mb-8 max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.65)' }}>
            انضم إلى آلاف المتدربين السعوديين الذين اختاروا هان يوي بوابةً لتعلم اللغة الصينية وفتح آفاق مهنية جديدة
        </p>

        <div className="flex flex-wrap justify-center gap-4">
            <button
                onClick={() => setShowAuth('register')}
                className="px-10 py-4 rounded-xl font-bold text-base transition-all"
                style={{
                    background: 'linear-gradient(135deg, #c9a96e, #e5c999)',
                    color: '#161616',
                    boxShadow: '0 10px 35px rgba(229,201,153,0.35)',
                }}
            >
                سجل مجاناً الآن
            </button>

            <button
                onClick={() => setPage('courses')}
                className="px-10 py-4 rounded-xl font-bold text-base transition-all"
                style={{
                    background: '#020249',
                    color: '#8bc1f0',
                    border: '1px solid rgba(30,77,123,0.55)',
                }}
            >
                استعرض الدورات
            </button>
        </div>
    </div>
</section>
 <SectionDivider />
        </div>
    )
}
