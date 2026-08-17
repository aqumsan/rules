import { Clock, ArrowLeft } from 'lucide-react'
import { useApp } from '../context'
import { t } from '../i18n'
import { blogPosts } from '../data'

export default function BlogPage() {
  const { lang } = useApp()

  return (
    <div className="bg-chinese-pattern min-h-screen pt-20 pb-16">
      <div
        className="py-12 mb-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(112,0,0,0.35) 0%, rgba(2,2,73,0.95) 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4  relative z-10">
          <div className="font-chinese text-sm mb-2" style={{ color: 'rgba(229,201,153,0.6)' }}>博客</div>
          <h1 className="text-3xl md:text-4xl font-black mb-2" style={{ color: '#ffffff' }}>{t(lang, 'blog_title')}</h1>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>{t(lang, 'blog_subtitle')}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Featured */}
        <div
          className="rounded-2xl overflow-hidden mb-8 card-hover border-gold-hover"
          style={{ background: 'rgba(255,255,255,0.04)' }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative h-64 md:h-auto overflow-hidden bg-navy-light">
              <img src={blogPosts[0].image} alt={blogPosts[0].title[lang]} className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to left, rgba(2,2,73,0.7) 0%, transparent 60%)' }} />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className="badge text-white text-xs mb-4 self-start" style={{ background: '#020249' }}>
                {blogPosts[0].category[lang]}
              </span>
              <h2 className="font-black text-xl md:text-2xl mb-3" style={{ color: '#ffffff' }}>
                {blogPosts[0].title[lang]}
              </h2>
              <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.6)' }}>
                {blogPosts[0].excerpt[lang]}
              </p>
              <div className="flex items-center gap-3 text-xs mb-5" style={{ color: 'rgba(229,201,153,0.6)' }}>
                <span>{blogPosts[0].author}</span>
                <span>•</span>
                <span>{blogPosts[0].date}</span>
                <span className="flex items-center gap-1">
                  <Clock size={11} />
                  {blogPosts[0].readTime} دقائق
                </span>
              </div>
              <button
                className="self-start flex items-center gap-2 text-sm font-bold"
                style={{ color: '#e5c999',background: '#020249', padding:'10px' }}
              >
                {t(lang, 'read_more')}
                <ArrowLeft size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {blogPosts.map(post => (
            <div
              key={post.id}
              className="rounded-2xl overflow-hidden card-hover border-gold-hover flex flex-col"
              style={{ background: 'rgba(255,255,255,0.04)' }}
            >
              <div className="relative h-44 overflow-hidden bg-navy-light">
                <img src={post.image} alt={post.title[lang]} className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(2,2,73,0.75) 0%, transparent 60%)' }} />
                <div className="absolute top-3 right-3">
                  <span className="badge text-white text-xs" style={{ background: '#020249' }}>
                    {post.category[lang]}
                  </span>
                </div>
              </div>
              <div className="p-4 flex flex-col gap-2 flex-1">
                <div className="flex items-center gap-2 text-xs" style={{ color: 'rgba(229,201,153,0.6)' }}>
                  <span>{post.author}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Clock size={10} />{post.readTime} دقائق</span>
                </div>
                <h3 className="font-bold text-sm" style={{ color: '#ffffff' }}>{post.title[lang]}</h3>
                <p className="text-xs leading-relaxed line-clamp-3" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {post.excerpt[lang]}
                </p>
                <div className="mt-auto pt-2">
                  <button className="text-xs font-medium flex items-center gap-1" style={{ color: '#e5c999' }}>
                    {t(lang, 'read_more')} <ArrowLeft size={11} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
