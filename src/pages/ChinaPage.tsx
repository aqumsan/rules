import { useState } from 'react'
import { BookOpen, Calendar, Clock, ChevronLeft, Search, Tag } from 'lucide-react'
import { useApp } from '../context'

/* ─── Articles data ─── */
const articles = {
  culture: [
    {
      id: 'c1',
      title: 'الأعياد الصينية التقليدية وأسرارها',
      excerpt: 'رحلة عميقة داخل أجمل احتفالات الحضارة الصينية — من رأس السنة القمرية إلى مهرجان الفوانيس والتنانين، واكتشف الرمزية الثقافية الثرية خلف كل عيد.',
      image: 'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=600&h=350&fit=crop',
      date: '12 مارس 2025',
      readTime: 6,
      tags: ['ثقافة', 'أعياد', 'تقاليد'],
    },
    {
      id: 'c2',
      title: 'فن الخط الصيني — رشاقة الكلمة المرسومة',
      excerpt: 'الخط الصيني ليس مجرد كتابة، بل فن راقٍ يُجسّد روح الحضارة. تعرّف على أشهر أساليب الخط، من الكاي شو الكلاسيكي إلى الكاو شو السريع العفوي.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=350&fit=crop',
      date: '22 فبراير 2025',
      readTime: 5,
      tags: ['خط عربي', 'فنون', 'كتابة'],
    },
    {
      id: 'c3',
      title: 'الأوبرا الصينية — مسرح الألوان والتاريخ',
      excerpt: 'أوبرا بكين من أعرق الفنون الأدائية في العالم. اكتشف دلالات الألوان في مكياج الوجوه، ورمزية الأقنعة، وكيف تحكي هذه الفنون قصص الأبطال والإمبراطوريات.',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=350&fit=crop',
      date: '8 فبراير 2025',
      readTime: 7,
      tags: ['مسرح', 'أوبرا', 'فنون أدائية'],
    },
    {
      id: 'c4',
      title: 'فلسفة كونفوشيوس وأثرها في المجتمع الصيني',
      excerpt: 'تعاليم كونفوشيوس شكّلت الأخلاق والقيم الصينية عبر 2500 سنة. فهمها أساسي لفهم السلوك الصيني في العمل والأسرة والسياسة حتى اليوم.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=350&fit=crop',
      date: '5 يناير 2025',
      readTime: 8,
      tags: ['فلسفة', 'كونفوشيوس', 'قيم'],
    },
    {
      id: 'c5',
      title: 'الطب الصيني التقليدي — بين العلم والتراث',
      excerpt: 'آلاف السنين من الحكمة العلاجية تختزلها وصفات الطب الصيني. تعرّف على الوخز بالإبر، والأعشاب الطبية، ومفهوم التوازن بين طاقتَي اليين واليانغ.',
      image: 'https://images.unsplash.com/photo-1540202404-a2f29016b523?w=600&h=350&fit=crop',
      date: '18 ديسمبر 2024',
      readTime: 6,
      tags: ['طب', 'أعشاب', 'صحة'],
    },
    {
      id: 'c6',
      title: 'المطبخ الصيني — تنوع لا حدود له',
      excerpt: 'من نكهات كانتون الرقيقة إلى حرارة سيتشوان، والبخار اللطيف لديم سام، وقسوة الشمال الجليدي — المطبخ الصيني ثمانية عوالم في عالم واحد.',
      image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&h=350&fit=crop',
      date: '2 ديسمبر 2024',
      readTime: 5,
      tags: ['مطبخ', 'أطعمة', 'طهي'],
    },
  ],
  other: [
    {
      id: 'o1',
      title: 'الاقتصاد الصيني — قوة تُعيد رسم خارطة العالم',
      excerpt: 'كيف أصبحت الصين ثاني أكبر اقتصادات العالم وما أبرز مبادرات التنمية؟ ومباذا تعني مبادرة الحزام والطريق للعالم العربي تحديداً؟',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=350&fit=crop',
      date: '1 مارس 2025',
      readTime: 7,
      tags: ['اقتصاد', 'تجارة', 'مبادرات'],
    },
    {
      id: 'o2',
      title: 'السياحة في الصين — أبرز المعالم التي لا تُفوَّت',
      excerpt: 'من سور الصين العظيم إلى مدينة شيان وتماثيل الجند الطيني، ومن جبال الباندا إلى معابد شنغهاي — دليلك الشامل لاستكشاف كنوز الصين.',
      image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=600&h=350&fit=crop',
      date: '10 فبراير 2025',
      readTime: 6,
      tags: ['سياحة', 'معالم', 'سفر'],
    },
    {
      id: 'o3',
      title: 'التقنية الصينية والثورة الرقمية',
      excerpt: 'الذكاء الاصطناعي، 5G، WeChat، Alipay — كيف تقود الصين ثورة التكنولوجيا وما تداعياتها على الاقتصاد الرقمي العالمي؟',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=350&fit=crop',
      date: '30 يناير 2025',
      readTime: 6,
      tags: ['تقنية', 'ذكاء اصطناعي', 'ابتكار'],
    },
    {
      id: 'o4',
      title: 'العلاقات السعودية الصينية — شراكة استراتيجية',
      excerpt: 'حجم التبادل التجاري، الاستثمارات المشتركة، والتعاون في إطار رؤية 2030 — تحليل شامل للعلاقة المتنامية بين المملكة العربية السعودية والصين.',
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&h=350&fit=crop',
      date: '15 يناير 2025',
      readTime: 8,
      tags: ['علاقات دولية', 'سعودية', 'دبلوماسية'],
    },
    {
      id: 'o5',
      title: 'الرياضة الصينية — بين التراث والبطولات',
      excerpt: 'فنون الووشو، تنس الطاولة، والرياضات الجماهيرية — كيف صنعت الصين آلة رياضية عالمية مع الحفاظ على الفنون القتالية الموروثة.',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=350&fit=crop',
      date: '28 ديسمبر 2024',
      readTime: 5,
      tags: ['رياضة', 'ووشو', 'بطولات'],
    },
    {
      id: 'o6',
      title: 'تعلم الصينية — لماذا هي الخيار الأذكى اليوم؟',
      excerpt: 'مليار و400 مليون ناطق، ثاني أكبر اقتصاد، وبوابة لأضخم أسواق العالم — الأسباب العشرة التي تجعل تعلم الصينية قراراً مصيرياً في عصرنا.',
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&h=350&fit=crop',
      date: '10 ديسمبر 2024',
      readTime: 5,
      tags: ['تعليم', 'لغة', 'فرص'],
    },
  ],
}

type ChinaTab = 'culture' | 'other'

export default function ChinaPage() {
  const { setPage } = useApp()
  const [activeTab, setActiveTab] = useState<ChinaTab>('culture')
  const [search, setSearch] = useState('')
  const [featured, setFeatured] = useState<string | null>(null)

  const list = articles[activeTab].filter(a =>
    !search || a.title.includes(search) || a.excerpt.includes(search)
  )
  const featuredArticle = articles[activeTab].find(a => a.id === featured) ?? articles[activeTab][0]

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* ── Page Hero ── */}
     <div
        className="py-12 mb-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(112,0,0,0.35) 0%, rgba(2,2,73,0.95) 100%)' }}
>
<div className="max-w-7xl mx-auto px-4 relative z-10 ">
    <div className="font-chinese text-sm mb-2" style={{ color: 'rgba(229,201,153,0.6)' }}>中国</div>
<h1 className="text-3xl md:text-4xl font-black mb-3" style={{ color: '#ffffff' }}>
عن الصين
</h1>
<p className="text-sm  mx-auto" style={{ color: 'rgba(255,255,255,0.55)' }}>
مقالات ثرية ومتنوعة عن الحضارة والثقافة والاقتصاد الصيني — بقلم متخصصين في الشأن الصيني
</p>
</div>
</div>

      <div className="max-w-6xl mx-auto px-4">
        {/* ── Category tabs ── */}
        <div className="flex items-center gap-3 mb-8 flex-wrap">
          {([
            { key: 'culture' as const, label: 'الثقافة الصينية', zh: '中国文化', count: articles.culture.length },
            { key: 'other' as const,   label: 'أخرى',           zh: '其他',    count: articles.other.length },
          ]).map(tab => (
            <button
              key={tab.key}
              onClick={() => { setActiveTab(tab.key); setSearch(''); setFeatured(null) }}
              className="flex items-center gap-2.5 px-5 py-2.5 rounded-2xl font-bold text-sm transition-all"
              style={{
                background: activeTab === tab.key ? '#e5c999' : 'rgba(255,255,255,0.05)',
                color: activeTab === tab.key ? '#161616' : 'rgba(255,255,255,0.6)',
                border: `2px solid ${activeTab === tab.key ? '#e5c999' : 'rgba(229,201,153,0.12)'}`,
                boxShadow: activeTab === tab.key ? '0 6px 24px rgba(229,201,153,0.28)' : 'none',
              }}
            >
              <span className="font-chinese text-base" style={{ lineHeight: 1 }}>{tab.zh}</span>
              {tab.label}
              <span
                className="px-1.5 py-0.5 rounded-full text-xs font-black"
                style={{
                  background: activeTab === tab.key ? 'rgba(22,22,22,0.15)' : 'rgba(229,201,153,0.1)',
                  color: activeTab === tab.key ? '#161616' : 'rgba(229,201,153,0.7)',
                }}
              >
                {tab.count}
              </span>
            </button>
          ))}
          {search && (
            <span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
              — {list.length} نتيجة لـ &ldquo;{search}&rdquo;
            </span>
          )}
        </div>

        {/* ── Featured article (first / selected) ── */}
        {!search && (
          <div
            className="rounded-3xl overflow-hidden mb-10 relative cursor-pointer group"
            onClick={() => setFeatured(featuredArticle.id)}
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(229,201,153,0.12)' }}
          >
            <div className="flex flex-col md:flex-row">
              <div className="relative md:w-1/2 h-56 md:h-72 overflow-hidden flex-shrink-0">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(50,0,0,0.6) 0%, transparent 60%)' }} />
                <div className="absolute top-4 right-4">
                  <span className="badge text-xs font-bold" style={{ background: '#e5c999', color: '#161616' }}>
                    مقال مميز
                  </span>
                </div>
              </div>
              <div className="p-7 flex flex-col justify-center">
                <div className="flex flex-wrap gap-2 mb-3">
                  {featuredArticle.tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1 text-xs px-2 py-1 rounded-full" style={{ background: '#020249', color: 'rgba(229,201,153,0.7)' }}>
                      <Tag size={9} /> {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-xl md:text-2xl font-black mb-3 leading-tight" style={{ color: 'rgb(229, 201, 153)' }}>
                  {featuredArticle.title}
                </h2>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  {featuredArticle.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs mb-5" style={{ color: 'rgba(229,201,153,0.6)' }}>
                  <span className="flex items-center gap-1"><Calendar size={11} /> {featuredArticle.date}</span>
                  <span className="flex items-center gap-1"><Clock size={11} /> {featuredArticle.readTime} دقائق</span>
                </div>
                <button className="inline-flex items-center gap-1.5 font-bold text-sm" style={{ color: '#e5c999' }}>
                  اقرأ المقال كاملاً <ChevronLeft size={14} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Articles grid ── */}
        {list.length === 0 ? (
          <div className="text-center py-20" style={{ color: 'rgba(255,255,255,0.35)' }}>
            لا توجد نتائج لـ &ldquo;{search}&rdquo;
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {(search ? list : list.slice(1)).map(article => (
              <button
                key={article.id}
                onClick={() => setFeatured(article.id)}
                className="rounded-2xl overflow-hidden text-right group card-hover"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(229,201,153,0.08)' }}
              >
                {/* Thumbnail */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(50,0,0,0.8) 0%, transparent 55%)' }} />
                  <div className="absolute bottom-3 right-3 left-3">
                    <div className="flex flex-wrap gap-1">
                      {article.tags.slice(0,2).map(tag => (
                        <span key={tag} className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'linear-gradient(135deg, rgba(112, 0, 0, 0.6), rgb(2, 2, 73))', color: '#e5c999', backdropFilter: 'blur(8px)' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Content */}
                <div className="p-4">
                  <h3 className="font-bold text-sm leading-snug mb-2 line-clamp-2" style={{ color: 'rgb(229, 201, 153)' }}>
                    {article.title}
                  </h3>
                  <p className="text-xs leading-relaxed mb-3 line-clamp-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs" style={{ color: 'rgba(229,201,153,0.55)' }}>
                    <span className="flex items-center gap-1"><Calendar size={10} /> {article.date}</span>
                    <span className="flex items-center gap-1"><BookOpen size={10} /> {article.readTime} دقائق</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* ── Back to home ── */}
        <div className="mt-12 text-center">
          <button
            onClick={() => setPage('home')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium btn-outline"
          >
            <ChevronLeft size={15} />
            العودة إلى الرئيسية
          </button>
        </div>
      </div>
    </div>
  )
}
