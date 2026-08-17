import { Star, AtSign, Link, Mail, BookOpen, Users, Award } from 'lucide-react'
import { useApp } from '../context'
import { t } from '../i18n'
import { instructors, courses } from '../data'

export default function InstructorsPage() {
  const { lang, setPage, setSelectedCourseId } = useApp()

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Header */}
      <div
        className="py-12 mb-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(112,0,0,0.35) 0%, rgba(2,2,73,0.95) 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 relative z-10 ">
          <div className="font-chinese text-sm mb-2" style={{ color: 'rgba(229,201,153,0.6)' }}>教师团队</div>
          <h1 className="text-3xl md:text-4xl font-black mb-3" style={{ color: '#ffffff' }}>
            {t(lang, 'instructors_title')}
          </h1>
          <p className="text-sm  mx-auto" style={{ color: 'rgba(255,255,255,0.55)' }}>
            {t(lang, 'instructors_subtitle')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col gap-8">
          {instructors.map(inst => {
            const instCourses = courses.filter(c => inst.courses.includes(c.id))
            return (
              <div
                key={inst.id}
                className="glass-card rounded-2xl overflow-hidden card-hover"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
                  {/* Left: Photo & stats */}
                  <div
                    className="md:col-span-1 flex flex-col items-center py-8 px-6 text-center"
                    style={{ background: 'linear-gradient(135deg, rgba(112,0,0,0.25), rgba(2,2,73,0.3))' }}
                  >
                    <div className="relative mb-4">
                      <img
                        src={inst.photo}
                        alt={inst.name[lang]}
                        className="w-28 h-28 rounded-full object-cover"
                        style={{ border: '3px solid rgba(229,201,153,0.5)' }}
                      />
                      <div
                        className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ background: '#700000', border: '2px solid rgba(2,2,73,0.9)' }}
                      >
                        <Award size={14} style={{ color: '#e5c999' }} />
                      </div>
                    </div>
                    <h3 className="font-black text-base mb-1" style={{ color: '#ffffff' }}>{inst.name[lang]}</h3>
                    <p className="text-xs mb-4 leading-snug" style={{ color: '#e5c999' }}>{inst.title[lang]}</p>

                    {/* Stars */}
                    <div className="flex gap-0.5 mb-1 justify-center">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} size={12} fill={i<=inst.rating?'#e5c999':'none'} style={{color:i<=inst.rating?'#e5c999':'rgba(229,201,153,0.3)'}} />
                      ))}
                    </div>
                    <div className="text-xs mb-4" style={{ color: 'rgba(229,201,153,0.6)' }}>{inst.rating} ({inst.reviewCount} تقييم)</div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-2 w-full mb-4">
                      {[
                        { value: inst.studentsCount.toLocaleString(), label: t(lang, 'students') },
                        { value: `${inst.courses.length}`, label: t(lang, 'courses_count') },
                        { value: `${inst.experience}`, label: 'سنة' },
                      ].map(s => (
                        <div key={s.label} className="text-center">
                          <div className="text-base font-black" style={{ color: '#e5c999' }}>{s.value}</div>
                          <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{s.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Social */}
                    <div className="flex gap-2 justify-center">
                      {inst.social.twitter && (
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(229,201,153,0.1)', color: 'rgba(229,201,153,0.7)' }}>
                          <AtSign size={14} />
                        </div>
                      )}
                      {inst.social.linkedin && (
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(229,201,153,0.1)', color: 'rgba(229,201,153,0.7)' }}>
                          <Link size={14} />
                        </div>
                      )}
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(229,201,153,0.1)', color: 'rgba(229,201,153,0.7)' }}>
                        <Mail size={14} />
                      </div>
                    </div>
                  </div>

                  {/* Right: Details */}
                  <div className="md:col-span-3 p-6 flex flex-col gap-5">
                    {/* Bio */}
                    <div>
                      <h4 className="font-bold text-sm mb-2" style={{ color: '#e5c999' }}>نبذة عن المدرب</h4>
                      <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
                        {inst.bio[lang]}
                      </p>
                    </div>

                    {/* Specializations */}
                    <div>
                      <h4 className="font-bold text-sm mb-2" style={{ color: '#e5c999' }}>التخصصات</h4>
                      <div className="flex flex-wrap gap-2">
                        {inst.specializations.map((s, i) => (
                          <span
                            key={i}
                            className="text-xs px-3 py-1 rounded-full"
                            style={{ background: '#020249', color: 'rgba(229,201,153,0.8)', border: '1px solid rgba(229,201,153,0.15)' }}
                          >
                            {s[lang]}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Courses */}
                    <div>
                      <h4 className="font-bold text-sm mb-3" style={{ color: '#e5c999' }}>دورات المدرب</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {instCourses.map(course => (
                          <button
                            key={course.id}
                            onClick={() => { setSelectedCourseId(course.id); setPage('course-detail') }}
                            className="flex items-start gap-3 p-3 rounded-xl text-right transition-all"
                            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(229,201,153,0.1)' }}
                          >
                            <img src={course.image} alt={course.name[lang]} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-bold truncate" style={{ color: '#ffffff' }}>{course.name[lang]}</div>
                              <div className="text-xs mt-0.5 flex items-center gap-1" style={{ color: 'rgba(229,201,153,0.6)' }}>
                                <BookOpen size={10} />
                                {course.hours} {t(lang, 'hours')}
                                <span className="mx-1">•</span>
                                <Users size={10} />
                                {course.enrolled}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
