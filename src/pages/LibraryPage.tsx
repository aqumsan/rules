import { useState } from 'react'
import { Play, FileText, Volume2, CheckSquare, Download, Film, BookOpen, Music } from 'lucide-react'
import { useApp } from '../context'
import { t } from '../i18n'
import { libraryItems } from '../data'

/* ─── Free media content (منقول من AboutPage) ─── */
type MediaTab = 'series' | 'books' | 'songs'

const mediaItems: Record<MediaTab, { id: string; title: string; desc: string; image: string; meta: string }[]> = {
  series: [
    { id: 's1', title: 'مسلسل: طريق الحرير الجديد', desc: 'مسلسل تاريخي يحكي التبادل الحضاري بين الشرق والغرب، مع ترجمة عربية تعليمية.', image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=240&fit=crop', meta: '24 حلقة • HSK 3' },
    { id: 's2', title: 'مسلسل: أسرار شانغهاي', desc: 'درامية معاصرة من قلب شانغهاي الحديثة — حياة يومية وعلاقات إنسانية بلغة صينية مبسّطة.', image: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=400&h=240&fit=crop', meta: '30 حلقة • HSK 2' },
    { id: 's3', title: 'فيلم: رحلة إلى بيجين', desc: 'وثائقي تعليمي يصحبك في جولة عبر عاصمة الصين ومعالمها التاريخية الكبرى.', image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=400&h=240&fit=crop', meta: '90 دقيقة • HSK 1' },
    { id: 's4', title: 'فيلم: قصر النساء', desc: 'ملحمة تاريخية داخل القصر الإمبراطوري الصيني في عهد أسرة مينغ المجيدة.', image: 'https://images.unsplash.com/photo-1586155851869-5e3cd7b44e60?w=400&h=240&fit=crop', meta: '45 حلقة • HSK 4' },
  ],
  books: [
    { id: 'b1', title: 'القرآن الكريم مترجم إلى الصينية', desc: 'ترجمة معتمدة مع الشرح — مرجع أساسي لكل متعلم يريد فهم المصطلحات الدينية بالصينية.', image: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400&h=240&fit=crop', meta: '604 صفحة • PDF مجاني' },
    { id: 'b2', title: 'HSK 1 — المفردات الأساسية', desc: '150 كلمة ضرورية لاجتياز الاختبار الدولي مع أمثلة وتدريبات تطبيقية مصوّرة.', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=240&fit=crop', meta: '85 صفحة • +12,000 تحميل' },
    { id: 'b3', title: 'أمثال وحكم صينية مترجمة', desc: '200 مثل وحكمة مترجمة بشرح السياق الثقافي والتاريخي — ثروة لغوية والثقافية في كتاب.', image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=240&fit=crop', meta: '160 صفحة • HSK 3' },
    { id: 'b4', title: 'النحو الصيني المبسّط للعرب', desc: 'شرح قواعد الصينية بأسلوب مقارن مع العربية — خاص بالناطقين بالعربية لتسريع التعلم.', image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=240&fit=crop', meta: '240 صفحة • HSK 2-3' },
  ],
  songs: [
    { id: 'sg1', title: 'أغنية الأرقام الصينية', desc: 'تعلم الأرقام من 1 إلى 100 بأغنية إيقاعية مبهجة تساعد على الحفظ السريع والممتع.', image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=240&fit=crop', meta: '3:45 دقيقة • HSK 1 • +18,000 استماع' },
    { id: 'sg2', title: 'أغنية: أحب الصين 我爱中国', desc: 'أغنية وطنية شهيرة مع ترجمة عربية تفصيلية لكل مقطع لفهم ثقافة الانتماء الصيني.', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=240&fit=crop', meta: '4:20 دقيقة • HSK 2' },
    { id: 'sg3', title: 'أغنية ليلة القمر المكتمل', desc: 'أغنية كلاسيكية رومانسية تُغنى في مهرجان منتصف الخريف مع شرح المفردات الشعرية.', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=240&fit=crop', meta: '5:12 دقيقة • HSK 3' },
    { id: 'sg4', title: 'أغنية الأربعة فصول 四季歌', desc: 'تعلم أسماء الفصول والطبيعة الصينية من خلال لحن جميل يجمع الشعر بالموسيقى التقليدية.', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&h=240&fit=crop', meta: '3:55 دقيقة • HSK 2' },
  ],
}

const mediaTabs: { key: MediaTab; Icon: typeof Film; label: string; zh: string }[] = [
  { key: 'series', Icon: Film,     label: 'مسلسلات وأفلام', zh: '影视' },
  { key: 'books',  Icon: BookOpen, label: 'كتب ومراجع',     zh: '书籍' },
  { key: 'songs',  Icon: Music,    label: 'أغاني تعليمية',   zh: '音乐' },
]

/* ─── فاصل بسيط بين القسمين ─── */
function SectionDivider() {
  return (
    <div
      className="my-16"
      style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(229,201,153,0.4), transparent)' }}
    />
  )
}

export default function LibraryPage() {
  const { lang } = useApp()
  const [mediaTab, setMediaTab] = useState<MediaTab>('series')

  const typeIcons  = { video: Play, pdf: FileText, audio: Volume2, quiz: CheckSquare }
  const typeColors = { video: '#700000', pdf: 'var(--color-blue)', audio: '#c9a96e', quiz: '#166534' }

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
المكتبة العامة
</h1>
<p className="text-sm  mx-auto" style={{ color: 'rgba(255,255,255,0.55)' }}>
مكتبة يوجد فيها كل ما يلزمك لتعلم اللغة الصينية
</p>
</div>
</div>

      <div className="max-w-7xl mx-auto px-4">

        {/* ═══════════ القسم 1: المكتبة (فيديو/PDF/صوت/اختبارات) ═══════════ */}
        <section>
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full" style={{ background: 'rgba(229,201,153,0.08)', border: '1px solid rgba(229,201,153,0.2)' }}>
              <span className="font-chinese text-sm" style={{ color: '#e5c999' }}>学习资源</span>
              <span className="text-xs" style={{ color: 'rgba(229,201,153,0.7)' }}>موارد الدراسة</span>
            </div>
            <h2 className="text-2xl font-black" style={{ color: '#ffffff' }}>
              الدروس <span className="text-gold-gradient">والاختبارات</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {libraryItems.map(item => {
              const Icon = typeIcons[item.type]
              const color = typeColors[item.type]
              return (
                <div
                  key={item.id}
                  className="rounded-2xl overflow-hidden card-hover border-gold-hover"
                  style={{ background: 'rgba(229,201,153,0.05)', border: '1px solid rgba(229,201,153,0.12)', borderTop: '2px solid rgba(229,201,153,0.4)' }}
                >
                  <div className="relative h-40 overflow-hidden bg-navy-light">
                    <img src={item.image} alt={item.title[lang]} className="w-full h-full object-cover" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(20,0,0,0.85) 0%, transparent 55%)' }} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ background: `${color}cc`, backdropFilter: 'blur(4px)' }}
                      >
                        <Icon size={20} style={{ color: item.type === 'audio' ? '#161616' : '#e5c999' }} />
                      </div>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="badge text-white text-xs" style={{ background: color, color: item.type === 'audio' ? '#161616' : '#fff' }}>
                        {item.type === 'video' ? 'فيديو' : item.type === 'pdf' ? 'PDF' : item.type === 'audio' ? 'صوت' : 'اختبار'}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-sm mb-2" style={{ color: '#ffffff' }}>{item.title[lang]}</h3>
                    <p className="text-xs leading-relaxed mb-3 line-clamp-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                      {item.description[lang]}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="text-xs" style={{ color: 'rgba(229,201,153,0.6)' }}>
                        {item.duration || (item.downloads ? `${item.downloads.toLocaleString()} تحميل` : '')}
                      </div>
                      <button
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all btn-gold"
                      >
                        {item.type === 'pdf' ? <><Download size={11} /> تحميل</> : <><Play size={11} fill="#161616" /> ابدأ</>}
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <SectionDivider />

        {/* ═══════════ القسم 2: المحتوى الترفيهي المجاني (منقول من عن المنصة) ═══════════ */}
        <section>
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full" style={{ background: 'rgba(229,201,153,0.08)', border: '1px solid rgba(229,201,153,0.2)' }}>
              <span className="font-chinese text-sm" style={{ color: '#e5c999' }}>免费内容</span>
              <span className="text-xs" style={{ color: 'rgba(229,201,153,0.7)' }}>محتوى مجاني</span>
            </div>
            <h2 className="text-3xl font-black mb-2" style={{ color: '#ffffff' }}>
              محتوانا <span className="text-gold-gradient">التعليمي المجاني</span>
            </h2>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
              مسلسلات وأفلام وكتب وأغاني صينية مختارة لتعزيز رحلتك في تعلم اللغة
            </p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-7">
            {mediaTabs.map(({ key, Icon, label, zh }) => {
              const active = mediaTab === key
              return (
                <button
                  key={key}
                  onClick={() => setMediaTab(key)}
                  className="flex items-center gap-2.5 px-5 py-2.5 rounded-2xl font-bold text-sm transition-all"
                  style={{
                    background: active ? '#e5c999' : 'rgba(255,255,255,0.05)',
                    color: active ? '#161616' : 'rgba(255,255,255,0.6)',
                    border: `2px solid ${active ? '#e5c999' : 'rgba(229,201,153,0.12)'}`,
                    boxShadow: active ? '0 6px 24px rgba(229,201,153,0.28)' : 'none',
                  }}
                >
                  <Icon size={17} />
                  <span>{label}</span>
                  <span className="font-chinese text-xs" style={{ opacity: 0.6 }}>{zh}</span>
                </button>
              )
            })}
          </div>

          {/* Items grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {mediaItems[mediaTab].map(item => (
              <div
                key={item.id}
                className="rounded-2xl overflow-hidden card-hover group"
                style={{ background: 'rgba(229,201,153,0.05)', border: '1px solid rgba(229,201,153,0.1)' }}
              >
                <div className="relative h-40 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(20,0,0,0.85) 0%, transparent 50%)' }} />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'rgba(229,201,153,0.2)', backdropFilter: 'blur(8px)', border: '2px solid rgba(229,201,153,0.4)' }}>
                      {mediaTab === 'books'
                        ? <Download size={18} style={{ color: '#e5c999' }} />
                        : mediaTab === 'songs'
                        ? <Volume2 size={18} style={{ color: '#e5c999' }} />
                        : <Play size={18} fill="#e5c999" style={{ color: '#e5c999' }} />}
                    </div>
                  </div>
                </div>
                <div className="p-3.5">
                  <h4 className="font-bold text-xs leading-snug mb-1.5" style={{ color: '#ffffff' }}>{item.title}</h4>
                  <p className="text-xs leading-relaxed mb-2.5 line-clamp-2" style={{ color: 'rgba(255,255,255,0.45)' }}>{item.desc}</p>
                  <div className="text-xs" style={{ color: 'rgba(229,201,153,0.6)' }}>{item.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}