import { useState } from 'react'
import { Search, Clock, Users, BookOpen, Star, ChevronDown } from 'lucide-react'
import { useApp } from '../context'
import { t } from '../i18n'
import { courses } from '../data'

export default function CoursesPage() {
  const { lang, setPage, setSelectedCourseId, setShowAuth, isLoggedIn } = useApp()
  const [search, setSearch] = useState('')
  const [filterLevel, setFilterLevel] = useState('all')
  const [filterType, setFilterType] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [visible, setVisible] = useState(6)

  const categories = [
    { value: 'all', label: t(lang, 'filter_all') },
    { value: 'hsk', label: 'HSK' },
    { value: 'business', label: lang === 'ar' ? 'أعمال' : lang === 'zh' ? '商务' : 'Business' },
    { value: 'pronunciation', label: lang === 'ar' ? 'نطق' : lang === 'zh' ? '发音' : 'Pronunciation' },
    { value: 'culture', label: lang === 'ar' ? 'ثقافة' : lang === 'zh' ? '文化' : 'Culture' },
    { value: 'travel', label: lang === 'ar' ? 'سفر' : lang === 'zh' ? '旅游' : 'Travel' },
  ]

  const levels = [
    { value: 'all', label: t(lang, 'filter_all') },
    { value: 'beginner', label: t(lang, 'level_beginner') },
    { value: 'intermediate', label: t(lang, 'level_intermediate') },
    { value: 'advanced', label: t(lang, 'level_advanced') },
    { value: 'all_levels', label: t(lang, 'level_all') },
  ]

  const types = [
    { value: 'all', label: t(lang, 'filter_all') },
    { value: 'presence', label: t(lang, 'type_presence') },
    { value: 'online-sync', label: t(lang, 'type_online_sync') },
    { value: 'online-async', label: t(lang, 'type_online_async') },
    { value: 'blended', label: t(lang, 'type_blended') },
  ]

  // ✅ typeColors متناسقة مع الثيم — أحمر + أزرق + فحمي + ذهبي
  const typeColors: Record<string, string> = {
    presence:       '#700000',
    'online-sync':  'var(--color-blue)',
    'online-async': '#1c1210',
    blended:        'rgba(180,140,60,0.85)',
  }

  const filtered = courses.filter(c => {
    const q = search.toLowerCase()
    const matchSearch = !search
      || c.name[lang].toLowerCase().includes(q)
      || c.description[lang].toLowerCase().includes(q)
    const matchLevel = filterLevel === 'all' || filterLevel === 'all_levels'
      ? true
      : c.level === filterLevel || (filterLevel === 'all_levels' && c.level === 'all')
    const matchType = filterType === 'all' || c.type === filterType
    const matchCat  = filterCategory === 'all' || c.category === filterCategory
    return matchSearch && matchLevel && matchType && matchCat
  })

  const shown = filtered.slice(0, visible)

  return (
    <div className="bg-chinese-pattern min-h-screen pt-24 pb-16">

      {/* ── Header ── ✅ أحمر متناسق مع باقي الموقع */}
      <div
        className="py-12 mb-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(112,0,0,0.35) 0%, rgba(2,2,73,0.95) 100%)' }}
>
<div className="max-w-7xl mx-auto px-4 relative z-10 ">
    <div className="font-chinese text-sm mb-2" style={{ color: 'rgba(229,201,153,0.6)' }}>课程列表</div>
<h1 className="text-3xl md:text-4xl font-black mb-3" style={{ color: '#ffffff' }}>
{t(lang, 'courses_title')}
</h1>
<p className="text-sm  mx-auto" style={{ color: 'rgba(255,255,255,0.55)' }}>
{t(lang, 'courses_subtitle')}
</p>
</div>
</div>

     <div className="max-w-7xl mx-auto px-4">
    {/* ── Main Layout (Grid with Sidebar for Filters) ── */}
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* ── Sidebar Filters ── */}
        <div 
            className="lg:col-span-1 rounded-3xl p-6 sticky top-6 shadow-xl"
            style={{
                background: 'linear-gradient(135deg, rgba(229,201,153,0.05) 0%, rgba(2,2,73,0.1) 100%)',
                border: '1px solid rgba(229,201,153,0.18)',
                backdropFilter: 'blur(16px)',
            }}
        >
            <div className="flex items-center justify-between mb-6 pb-3" style={{ borderBottom: '1px solid rgba(229,201,153,0.12)' }}>
                <h3 className="font-bold text-sm tracking-wider" style={{ color: '#e5c999' }}>
                    تصفية الدورات
                </h3>
                <div className="w-2 h-2 rounded-full" style={{ background: '#e5c999', boxShadow: '0 0 8px #e5c999' }} />
            </div>

            <div className="space-y-6">
                {[
                    { label: t(lang, 'filter_category'), items: categories, value: filterCategory, setter: setFilterCategory },
                    { label: t(lang, 'filter_level'),    items: levels,     value: filterLevel,    setter: setFilterLevel },
                    { label: t(lang, 'filter_type'),     items: types,      value: filterType,     setter: setFilterType },
                ].map(group => (
                    <div key={group.label} className="space-y-2">
                        <div className="text-xs font-bold" style={{ color: 'rgba(229,201,153,0.85)' }}>
                            {group.label}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                            {group.items.map(item => {
                                const isActive = group.value === item.value;
                                return (
                                    <button
                                        key={item.value}
                                        onClick={() => group.setter(item.value)}
                                        className="px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-300"
                                        style={{
                                            background: isActive
                                                ? '#020249'
                                                : 'rgba(255,255,255,0.03)',
                                            color: isActive ? '#e5c999' : 'rgba(255,255,255,0.6)',
                                            border: isActive
                                                ? '1px solid rgba(229,201,153,0.4)'
                                                : '1px solid rgba(255,255,255,0.06)',
                                            boxShadow: isActive ? '0 4px 12px rgba(112,0,0,0.4)' : 'none',
                                        }}
                                    >
                                        {item.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* ── Content Area (Search + Courses Grid) ── */}
        <div className="lg:col-span-3 space-y-6">
            
            {/* Search Bar & Results Count Header */}
            <div 
                className="rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg"
                style={{
                    background: 'rgba(229,201,153,0.04)',
                    border: '1px solid rgba(229,201,153,0.15)',
                    backdropFilter: 'blur(10px)',
                }}
            >
                {/* Search Input */}
                <div className="relative w-full sm:w-80">
                    <input
                        className="w-full rounded-xl py-2.5 pr-10 pl-4 text-xs font-medium outline-none transition-all"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder={t(lang, 'search_placeholder')}
                        style={{
                            background: 'rgba(0,0,0,0.2)',
                            border: '1px solid rgba(229,201,153,0.2)',
                            color: '#fff',
                        }}
                    />
                    <Search
                        size={16}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2"
                        style={{ color: '#e5c999' }}
                    />
                </div>

                {/* Results Count */}
                <div className="text-xs font-medium flex items-center gap-2" style={{ color: 'rgba(229,201,153,0.8)' }}>
                    <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#e5c999' }} />
                    <span>{filtered.length} دورة متاحة للتعلم</span>
                </div>
            </div>

            {/* ── Course Grid ── */}
            {shown.length === 0 ? (
                <div className="text-center py-20 rounded-3xl" style={{ background: 'rgba(229,201,153,0.02)', border: '1px solid rgba(229,201,153,0.08)', color: 'rgba(255,255,255,0.4)' }}>
                    <div className="font-chinese text-5xl mb-4" style={{ color: 'rgba(229,201,153,0.2)' }}>找不到</div>
                    <p className="text-sm">لا توجد دورات تطابق بحثك أو الفلاتر المحددة</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {shown.map(course => {
                        const fillPct = Math.round((course.enrolled / course.capacity) * 100)
                        return (
                            <div
                                key={course.id}
                                className="rounded-2xl overflow-hidden card-hover flex flex-col shadow-xl transition-all duration-300"
                                style={{
                                    background: 'rgba(229,201,153,0.04)',
                                    border: '1px solid rgba(229,201,153,0.12)',
                                    borderTop: '2px solid rgba(229,201,153,0.3)',
                                }}
                            >
                                {/* صورة الكارت */}
                                <div className="relative h-44 overflow-hidden" style={{ background: '#1c1210' }}>
                                    <img
                                        src={course.image}
                                        alt={course.name[lang]}
                                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                    />
                                    {/* تراكب أحمر */}
                                    <div
                                        className="absolute inset-0"
                                        style={{ background: 'linear-gradient(to top, rgba(20,0,0,0.9) 0%, rgba(112,0,0,0.2) 55%, transparent 100%)' }}
                                    />
                                    {/* نوع الدورة */}
                                    <div className="absolute top-3 right-3">
                                        <span
                                            className="badge text-white text-xs px-2.5 py-1 rounded-lg"
                                            style={{ background: typeColors[course.type] || '#700000', opacity: 0.95 }}
                                        >
                                            {t(lang, `type_${course.type.replace('-', '_')}` as any)}
                                        </span>
                                    </div>
                                    {/* التقييم */}
                                    <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                                        <div className="flex items-center gap-1">
                                            <div className="flex gap-0.5">
                                                {[1,2,3,4,5].map(i => (
                                                    <Star
                                                        key={i} size={10}
                                                        fill={i <= course.rating ? '#e5c999' : 'none'}
                                                        style={{ color: i <= course.rating ? '#e5c999' : 'rgba(229,201,153,0.3)' }}
                                                    />
                                                ))}
                                            </div>
                                            <span className="text-xs font-medium" style={{ color: '#e5c999' }}>
                                                {course.rating}
                                            </span>
                                        </div>
                                        <span className="text-xs" style={{ color: 'rgba(229,201,153,0.6)' }}>
                                            ({course.reviewCount})
                                        </span>
                                    </div>
                                </div>

                                {/* محتوى الكارت */}
                                <div className="p-4 flex flex-col gap-3 flex-1">
                                    {/* بادجات رقم الدورة والمستوى */}
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <span
                                            className="text-xs px-2.5 py-0.5 rounded-full font-medium"
                                            style={{ background: '#020249', color: '#e5c999' }}
                                        >
                                            {course.number}
                                        </span>
                                        <span
                                            className="text-xs px-2.5 py-0.5 rounded-full"
                                            style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.6)' }}
                                        >
                                            {course.level === 'beginner'     ? t(lang, 'level_beginner')
                                                : course.level === 'intermediate' ? t(lang, 'level_intermediate')
                                                : course.level === 'advanced'     ? t(lang, 'level_advanced')
                                                : t(lang, 'level_all')}
                                        </span>
                                    </div>

                                    <h3 className="font-bold text-sm leading-snug" style={{ color: 'rgb(229, 201, 153)' }}>
                                        {course.name[lang]}
                                    </h3>
                                    <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                                        {course.description[lang]}
                                    </p>

                                    {/* إحصائيات صغيرة */}
                                    <div className="grid grid-cols-3 gap-2 text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
                                        {[
                                            { icon: Clock,    value: course.hours, label: t(lang, 'hours') },
                                            { icon: Users,    value: course.enrolled, label: t(lang, 'enrolled') },
                                            { icon: BookOpen, value: course.days, label: t(lang, 'days_word') },
                                        ].map(({ icon: Icon, value, label }) => (
                                            <div
                                                key={label}
                                                className="flex flex-col items-center rounded-xl py-2"
                                                style={{ background: 'rgba(229,201,153,0.04)', border: '1px solid rgba(229,201,153,0.08)' }}
                                            >
                                                <Icon size={12} style={{ color: '#e5c999' }} />
                                                <span className="mt-1 font-medium" style={{ color: '#fff' }}>{value}</span>
                                                <span>{label}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* شريط الطاقة */}
                                    <div>
                                        <div
                                            className="flex justify-between text-xs mb-1"
                                            style={{ color: 'rgba(255,255,255,0.4)' }}
                                        >
                                            <span>{t(lang, 'capacity')}: {course.capacity}</span>
                                            <span style={{ color: fillPct >= 80 ? '#f87171' : 'rgba(229,201,153,0.6)' }}>
                                                {fillPct}%
                                            </span>
                                        </div>
                                        <div className="progress-bar">
                                            <div className="progress-fill" style={{ width: `${fillPct}%` }} />
                                        </div>
                                    </div>

                                    {/* السعر والأزرار */}
                                    <div className="flex items-center justify-between mt-auto pt-2">
                                        <div className="text-lg font-black" style={{ color: '#e5c999' }}>
                                            {course.price.toLocaleString()}{' '}
                                            <span className="text-xs font-normal" style={{ color: 'rgba(229,201,153,0.7)' }}>
                                                ر.س
                                            </span>
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => { setSelectedCourseId(course.id); setPage('course-detail') }}
                                                className="px-3 py-1.5 rounded-xl text-xs font-medium transition-all"
                                                style={{
                                                    border: '1px solid rgba(30,77,123,0.5)',
                                                    color: '#8bc1f0',
                                                    background: 'rgba(30,77,123,0.1)',
                                                }}
                                            >
                                                {t(lang, 'view_details')}
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setSelectedCourseId(course.id)
                                                    isLoggedIn ? setPage('payment') : setShowAuth('register')
                                                }}
                                                className="px-3 py-1.5 rounded-xl text-xs font-bold transition-all btn-gold"
                                            >
                                                {t(lang, 'enroll_now')}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}

            {/* Load more */}
            {visible < filtered.length && (
                <div className="text-center pt-6">
                    <button
                        onClick={() => setVisible(v => v + 6)}
                        className="px-8 py-3 rounded-2xl font-bold text-xs transition-all inline-flex items-center gap-2 shadow-lg"
                        style={{
                            color: '#fff',
                            background: '#020249',
                            border: '1px solid #020249',
                        }}
                    >
                        <ChevronDown size={16} />
                        {t(lang, 'load_more')} ({filtered.length - visible} دورة متبقية)
                    </button>
                </div>
            )}

        </div>
    </div>
</div>
    </div>
  )
}