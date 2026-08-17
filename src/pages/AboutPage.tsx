import { useState } from "react"
import { ChevronDown, ChevronUp, Target, Eye, Flag, Film, BookOpen, Music, Play, Download, Volume2, Award, Globe, Share2 } from "lucide-react"
import { useApp } from "../context"
import { t } from "../i18n"
import { faqs, siteStats } from "../data"

/* ─── Free media content ─── */
type MediaTab = 'series' | 'books' | 'songs'

const mediaItems: Record<MediaTab, { id: string; title: string; desc: string; image: string; meta: string }[]> = {
  series: [
    { id:'s1', title:'مسلسل: طريق الحرير الجديد', desc:'مسلسل تاريخي يحكي التبادل الحضاري بين الشرق والغرب، مع ترجمة عربية تعليمية.', image:'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=240&fit=crop', meta:'24 حلقة • HSK 3' },
    { id:'s2', title:'مسلسل: أسرار شانغهاي', desc:'درامية معاصرة من قلب شانغهاي الحديثة — حياة يومية وعلاقات إنسانية بلغة صينية مبسّطة.', image:'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=400&h=240&fit=crop', meta:'30 حلقة • HSK 2' },
    { id:'s3', title:'فيلم: رحلة إلى بيجين', desc:'وثائقي تعليمي يصحبك في جولة عبر عاصمة الصين ومعالمها التاريخية الكبرى.', image:'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=400&h=240&fit=crop', meta:'90 دقيقة • HSK 1' },
    { id:'s4', title:'فيلم: قصر النساء', desc:'ملحمة تاريخية داخل القصر الإمبراطوري الصيني في عهد أسرة مينغ المجيدة.', image:'https://images.unsplash.com/photo-1586155851869-5e3cd7b44e60?w=400&h=240&fit=crop', meta:'45 حلقة • HSK 4' },
  ],
  books: [
    { id:'b1', title:'القرآن الكريم مترجم إلى الصينية', desc:'ترجمة معتمدة مع الشرح — مرجع أساسي لكل متعلم يريد فهم المصطلحات الدينية بالصينية.', image:'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400&h=240&fit=crop', meta:'604 صفحة • PDF مجاني' },
    { id:'b2', title:'HSK 1 — المفردات الأساسية', desc:'150 كلمة ضرورية لاجتياز الاختبار الدولي مع أمثلة وتدريبات تطبيقية مصوّرة.', image:'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=240&fit=crop', meta:'85 صفحة • +12,000 تحميل' },
    { id:'b3', title:'أمثال وحكم صينية مترجمة', desc:'200 مثل وحكمة مترجمة بشرح السياق الثقافي والتاريخي — ثروة لغوية والثقافية في كتاب.', image:'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=240&fit=crop', meta:'160 صفحة • HSK 3' },
    { id:'b4', title:'النحو الصيني المبسّط للعرب', desc:'شرح قواعد الصينية بأسلوب مقارن مع العربية — خاص بالناطقين بالعربية لتسريع التعلم.', image:'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=240&fit=crop', meta:'240 صفحة • HSK 2-3' },
  ],
  songs: [
    { id:'sg1', title:'أغنية الأرقام الصينية', desc:'تعلم الأرقام من 1 إلى 100 بأغنية إيقاعية مبهجة تساعد على الحفظ السريع والممتع.', image:'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=240&fit=crop', meta:'3:45 دقيقة • HSK 1 • +18,000 استماع' },
    { id:'sg2', title:'أغنية: أحب الصين 我爱中国', desc:'أغنية وطنية شهيرة مع ترجمة عربية تفصيلية لكل مقطع لفهم ثقافة الانتماء الصيني.', image:'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=240&fit=crop', meta:'4:20 دقيقة • HSK 2' },
    { id:'sg3', title:'أغنية ليلة القمر المكتمل', desc:'أغنية كلاسيكية رومانسية تُغنى في مهرجان منتصف الخريف مع شرح المفردات الشعرية.', image:'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=240&fit=crop', meta:'5:12 دقيقة • HSK 3' },
    { id:'sg4', title:'أغنية الأربعة فصول 四季歌', desc:'تعلم أسماء الفصول والطبيعة الصينية من خلال لحن جميل يجمع الشعر بالموسيقى التقليدية.', image:'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&h=240&fit=crop', meta:'3:55 دقيقة • HSK 2' },
  ],
}

/* ─── Team Members Data ─── */
const teamMembers = [
  {
    name: 'د. عبد الله القحطاني',
    role: 'المؤسس والرئيس التنفيذي',
    zh: '创始人兼首席执行官',
    bio: 'حاصل على الدكتوراه في اللغويات التطبيقية من جامعة بيكين، وخبير في تطوير المناهج التعليمية الحديثة.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    tag: 'خبير لغوي'
  },
  {
    name: 'الأستاذة لي يو (Li Yu)',
    role: 'رسيم الخبراء والمدربين الصينيين',
    zh: '中方专家主任',
    bio: 'مدربة معتمدة لتعليم اللغة الصينية للناطقين بغيرها بخبرة تزيد عن 10 سنوات في التدريب الدولي.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    tag: 'مدربة معتمدة'
  },
  {
    name: 'مهند الشمري',
    role: 'مدير التكنولوجيا والمنصة',
    zh: '技术总监',
    bio: 'مطور برمجيات بخبرة واسعة في بناء منصات التعليم الإلكتروني وتجربة المستخدم التفاعلية.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    tag: 'تطوير تقني'
  },
  {
    name: 'سارة العتيبي',
    role: 'مسؤولة الشؤون الثقافية والطلابية',
    zh: '文化与学生事务主管',
    bio: 'متخصصة في التبادل الثقافي السعودي الصيني، ومسؤولة عن متابعة ودعم مسار الطلاب التعليمي.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    tag: 'شؤون الطلاب'
  },
]

const mediaTabs: { key: MediaTab; Icon: typeof Film; label: string; zh: string }[] = [
  { key: 'series', Icon: Film,     label: 'مسلسلات وأفلام', zh: '影视' },
  { key: 'books',  Icon: BookOpen, label: 'كتب ومراجع',     zh: '书籍' },
  { key: 'songs',  Icon: Music,    label: 'أغاني تعليمية',   zh: '音乐' },
]

export default function AboutPage() {
  const { lang } = useApp()
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [mediaTab, setMediaTab] = useState<MediaTab>('series')

  return (
    <div className="bg-chinese-pattern min-h-screen pt-20 pb-16">
      {/* Header */}
          <div
        className="py-12 mb-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(112,0,0,0.35) 0%, rgba(2,2,73,0.95) 100%)' }}
>
<div className="max-w-7xl mx-auto px-4 relative z-10 ">
    <div className="font-chinese text-sm mb-2" style={{ color: 'rgba(229,201,153,0.6)' }}>关于我们</div>
<h1 className="text-3xl md:text-4xl font-black mb-3" style={{ color: '#ffffff' }}>
{t(lang, "about_title")}
</h1>
<p className="text-sm  mx-auto" style={{ color: 'rgba(255,255,255,0.55)' }}>
منصة معهد لسان الشرق للغة الصينية — الأولى في تعليم اللغة الصينية في
المملكة العربية السعودية
</p>
</div>
</div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Mission, Vision, Goals */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Flag,
                title: t(lang, "about_mission"),
                text:
                  lang === "ar"
                    ? "نشر اللغة الصينية وتمكين المتدربين السعوديين والعرب من التواصل مع الحضارة الصينية، وتقديم تعليم عالي الجودة بأيدي مدربين متخصصين في بيئة تعليمية محفزة ومبتكرة."
                    : lang === "zh"
                      ? "传播汉语，使沙特和阿拉伯学员能够与中国文明交流，以专业讲师提供高质量教育。"
                      : "Spread the Chinese language and enable Saudi and Arab learners to connect with Chinese civilization, providing high-quality education with specialized instructors.",
                color: "#700000",
              },
              {
                icon: Eye,
                title: t(lang, "about_vision"),
                text:
                  lang === "ar"
                    ? "أن تكون منصة هان يوي المرجعية الأولى عربياً في تعليم اللغة الصينية، وأن تساهم في تعزيز العلاقات الثقافية والاقتصادية السعودية الصينية في إطار رؤية 2030."
                    : lang === "zh"
                      ? "成为阿拉伯世界汉语教学的首要参考平台，在2030愿景框架下促进沙中文化经济关系。"
                      : "To be the first Arabic reference in Chinese language teaching, contributing to strengthening Saudi-Chinese cultural and economic relations within Vision 2030.",
                color: "#020249",
              },
              {
                icon: Target,
                title: t(lang, "about_goals"),
                text:
                  lang === "ar"
                    ? "تدريب 10,000 متدرب، وإطلاق 50 دورة معتمدة، وبناء شراكات مع 20 مؤسسة صينية بحلول عام 2027، مع ضمان جودة تعليمية تتجاوز المعايير الدولية."
                    : lang === "zh"
                      ? "到2027年培训10,000名学员，推出50门认证课程，与20家中国机构建立合作关系。"
                      : "Train 10,000 students, launch 50 accredited courses, and build partnerships with 20 Chinese institutions by 2027, while ensuring educational quality that exceeds international standards.",
                color: "#4a0e6b",
              },
            ].map(({ icon: Icon, title, text, color }) => (
              <div
                key={title}
                className="rounded-2xl p-6 card-hover"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(229,201,153,0.1)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${color}40` }}
                >
                  <Icon size={22} style={{ color: "#e5c999" }} />
                </div>
                <h3
                  className="font-black text-lg mb-3"
                  style={{ color: "#e5c999" }}
                >
                  {title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="mb-16">
          <div
            className="rounded-2xl py-12 px-6 text-center relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(112,0,0,0.5) 0%, rgba(2,2,73,0.9) 100%)",
              border: "1px solid rgba(229,201,153,0.15)",
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(229,201,153,0.04) 0%, transparent 60%)",
              }}
            />
            <h2
              className="text-2xl font-black mb-8 relative z-10"
              style={{ color: "#ffffff" }}
            >
              إحصائيات منصة هان يوي
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
              {[
                {
                  value: `${siteStats.students.toLocaleString()}+`,
                  label:
                    lang === "ar"
                      ? "متدرب مسجل"
                      : lang === "zh"
                        ? "注册学员"
                        : "Enrolled Students",
                },
                {
                  value: `${siteStats.courses}+`,
                  label:
                    lang === "ar"
                      ? "دورة تدريبية"
                      : lang === "zh"
                        ? "培训课程"
                        : "Training Courses",
                },
                {
                  value: `${siteStats.instructors}+`,
                  label:
                    lang === "ar"
                      ? "مدرب متخصص"
                      : lang === "zh"
                        ? "专业讲师"
                        : "Specialized Instructors",
                },
                {
                  value: `${siteStats.satisfaction}%`,
                  label:
                    lang === "ar"
                      ? "نسبة رضا المتدربين"
                      : lang === "zh"
                        ? "学员满意度"
                        : "Student Satisfaction",
                },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl md:text-5xl font-black mb-2 text-gold-gradient">
                    {stat.value}
                  </div>
                  <div
                    className="text-sm"
                    style={{ color: "rgba(255,255,255,0.6)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Team Section (قسم فريق العمل الجديد) ─── */}
        <section className="mb-16">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full" style={{ background: 'rgba(229,201,153,0.08)', border: '1px solid rgba(229,201,153,0.2)' }}>
              <span className="font-chinese text-sm" style={{ color: '#e5c999' }}>我们的团队</span>
              <span className="text-xs" style={{ color: 'rgba(229,201,153,0.7)' }}>فريق العمل</span>
            </div>
            <h2 className="text-3xl font-black mb-2" style={{ color: '#ffffff' }}>
              خبراء يقودون <span className="text-gold-gradient">تميزك اللغوي</span>
            </h2>
            <p className="text-sm max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.5)' }}>
              نخبة من الأكاديميين والخبراء السعوديين والصينيين المجندين لتقديم أفضل تجربة تعليمية متكاملة
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="rounded-2xl overflow-hidden card-hover group relative flex flex-col"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(229,201,153,0.1)",
                }}
              >
                {/* Image container */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(to top, rgba(2,2,73,0.9) 0%, rgba(112,0,0,0.2) 50%, transparent 100%)",
                    }}
                  />
                  {/* Badge */}
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold" style={{ background: 'rgba(2,2,73,0.75)', backdropFilter: 'blur(4px)', color: '#e5c999', border: '1px solid rgba(229,201,153,0.2)' }}>
                    {member.tag}
                  </div>
                  {/* Chinese Name / Subtitle */}
                  <div className="absolute bottom-3 right-4 left-4">
                    <span className="font-chinese text-xs block mb-0.5" style={{ color: 'rgba(229,201,153,0.7)' }}>
                      {member.zh}
                    </span>
                    <h3 className="font-bold text-base" style={{ color: '#ffffff' }}>
                      {member.name}
                    </h3>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold mb-2" style={{ color: '#e5c999' }}>
                      {member.role}
                    </div>
                    <p className="text-xs leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.55)' }}>
                      {member.bio}
                    </p>
                  </div>

                  {/* Social / Links */}
                 {/* Social / Links */}
<div className="flex items-center gap-2 pt-3 border-t" style={{ borderColor: 'rgba(229,201,153,0.1)' }}>
  <a
    href="#link"
    onClick={(e) => e.preventDefault()}
    className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-105"
    style={{ background: 'rgba(255,255,255,0.06)', color: '#e5c999' }}
    title="موقع التواصل"
  >
    <Globe size={15} />
  </a>
  <a
    href="#link"
    onClick={(e) => e.preventDefault()}
    className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-105"
    style={{ background: 'rgba(255,255,255,0.06)', color: '#e5c999' }}
    title="مشاركة"
  >
    <Share2 size={15} />
  </a>
  <div className="mr-auto text-[10px]" style={{ color: 'rgba(255,255,255,0.3)' }}>
    معتمد دولياً
  </div>
</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Free Media Content Section ── */}
       

        {/* Story section */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="h-px w-12" style={{ background: "#e5c999" }} />
                <span
                  className="text-xs font-medium"
                  style={{ color: "#e5c999" }}
                >
                  قصتنا
                </span>
              </div>
              <h2
                className="text-3xl font-black mb-5"
                style={{ color: "#ffffff" }}
              >
                لماذا أسسنا <span className="text-gold-gradient">هان يوي؟</span>
              </h2>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                في عام 2022، لاحظ مؤسسو المنصة الفجوة الكبيرة بين الطلب المتزايد
                على الكفاءات اللغوية الصينية في السوق السعودية والعرض المحدود من
                برامج التعليم المتخصصة والمعتمدة. مع توقيع المملكة العربية
                السعودية على اتفاقيات استراتيجية ضخمة مع الصين في إطار رؤية
                2030، أصبح تعلم الصينية ضرورة مهنية لآلاف السعوديين.
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                انطلقت منصة هان يوي من هذا الإدراك لتوفر بيئة تعليمية متكاملة
                تجمع أمهر المدربين السعوديين والصينيين، وأحدث الأساليب
                التعليمية، والمحتوى المصمم خصيصاً لاحتياجات المتعلمين العرب.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <img
                src="https://images.unsplash.com/photo-1636202339022-7d67f7447e3a?w=400&h=300&fit=crop&auto=format"
                alt="Students learning"
                className="rounded-2xl w-full h-48 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1675298756751-61fd771e498d?w=400&h=300&fit=crop&auto=format"
                alt="Chinese characters"
                className="rounded-2xl w-full h-48 object-cover mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1627242412929-9addcd5599fe?w=400&h=300&fit=crop&auto=format"
                alt="Chinese text"
                className="rounded-2xl w-full h-48 object-cover -mt-4"
              />
              <img
                src="https://images.unsplash.com/photo-1582895516735-25a974f11f2c?w=400&h=300&fit=crop&auto=format"
                alt="China"
                className="rounded-2xl w-full h-48 object-cover mt-4"
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <div className="text-center mb-8">
            <h2
              className="text-3xl font-black mb-2"
              style={{ color: "#ffffff" }}
            >
              {t(lang, "faq_title")}
            </h2>
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
              {t(lang, "faq_subtitle")}
            </p>
          </div>
          <div className="max-w-3xl mx-auto flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(229,201,153,0.12)",
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-right"
                  style={{
                    background:
                      openFaq === i ? "rgba(229,201,153,0.06)" : "transparent",
                  }}
                >
                  <span
                    className="font-bold text-sm"
                    style={{ color: "#ffffff" }}
                  >
                    {faq.q[lang]}
                  </span>
                  {openFaq === i ? (
                    <ChevronUp size={16} style={{ color: "#e5c999" }} />
                  ) : (
                    <ChevronDown size={16} style={{ color: "#e5c999" }} />
                  )}
                </button>
                {openFaq === i && (
                  <div
                    className="px-5 pb-4 text-sm leading-relaxed"
                    style={{
                      color: "rgba(255,255,255,0.6)",
                      borderTop: "1px solid rgba(229,201,153,0.08)",
                    }}
                  >
                    <p className="pt-3">{faq.a[lang]}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}