import { useState } from 'react'
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react'
import { useApp } from '../context'
import { t } from '../i18n'

export default function ContactPage() {
  const { lang } = useApp()
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="min-h-screen pt-20 pb-16">
           <div
        className="py-12 mb-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(112,0,0,0.35) 0%, rgba(2,2,73,0.95) 100%)' }}
>
<div className="max-w-7xl mx-auto px-4 relative z-10 ">
    <div className="font-chinese text-sm mb-2" style={{ color: 'rgba(229,201,153,0.6)' }}>联系我们</div>
<h1 className="text-3xl md:text-4xl font-black mb-3" style={{ color: '#ffffff' }}>
{t(lang, 'contact_title')}
</h1>
<p className="text-sm  mx-auto" style={{ color: 'rgba(255,255,255,0.55)' }}>
نسعد بالرد على استفساراتكم ومساعدتكم
</p>
</div>
</div>

      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact info */}
          <div className="flex flex-col gap-4">
            {[
              { icon: Phone, title: 'الهاتف', value: '+966 11 XXX XXXX', dir: 'ltr' as const },
              { icon: Mail, title: 'البريد الإلكتروني', value: 'info@hanyuplatform.sa' },
              { icon: MapPin, title: 'العنوان', value: 'الرياض، المملكة العربية السعودية' },
            ].map(({ icon: Icon, title, value, dir }) => (
              <div
                key={title}
                className="glass-card rounded-xl p-5 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(112,0,0,0.5)' }}>
                  <Icon size={18} style={{ color: '#e5c999' }} />
                </div>
                <div>
                  <div className="text-xs font-medium mb-0.5" style={{ color: 'rgba(229,201,153,0.6)' }}>{title}</div>
                  <div className="text-sm font-bold" style={{ color: '#ffffff' }} dir={dir}>{value}</div>
                </div>
              </div>
            ))}

            {/* Working hours */}
            <div className="glass-card rounded-xl p-5">
              <h4 className="font-bold text-sm mb-3" style={{ color: '#e5c999' }}>ساعات العمل</h4>
              {[
                { day: 'الأحد - الخميس', time: '8:00 ص - 5:00 م' },
                { day: 'الجمعة - السبت', time: 'مغلق' },
              ].map(({ day, time }) => (
                <div key={day} className="flex justify-between text-xs py-2 border-b last:border-0" style={{ borderColor: 'rgba(229,201,153,0.08)', color: 'rgba(255,255,255,0.6)' }}>
                  <span>{day}</span>
                  <span style={{ color: '#e5c999' }}>{time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {sent ? (
              <div
                className="glass-card rounded-2xl p-10 text-center flex flex-col items-center gap-4"
              >
                <CheckCircle size={48} style={{ color: '#e5c999' }} />
                <h3 className="text-xl font-black" style={{ color: '#ffffff' }}>تم إرسال رسالتك بنجاح!</h3>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>سيتواصل معك فريقنا خلال 24 ساعة</p>
                <button
                  onClick={() => setSent(false)}
                  className="px-6 py-2.5 rounded-xl font-bold text-sm mt-2"
                  style={{ border: '1px solid rgba(229,201,153,0.4)', color: '#e5c999' }}
                >
                  إرسال رسالة أخرى
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 flex flex-col gap-4">
                <h3 className="font-bold text-base mb-2" style={{ color: '#e5c999' }}>أرسل رسالتك</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.7)' }}>{t(lang, 'contact_name')} *</label>
                    <input className="input-field" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.7)' }}>{t(lang, 'contact_email')} *</label>
                    <input type="email" className="input-field" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required dir="ltr" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.7)' }}>{t(lang, 'contact_subject')} *</label>
                  <input className="input-field" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.7)' }}>{t(lang, 'contact_message')} *</label>
                  <textarea
                    className="input-field"
                    rows={5}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    required
                    style={{ resize: 'vertical' }}
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm transition-all"
                  style={{ background: '#020249', color: '#e5c999', boxShadow: '0 6px 20px rgba(112,0,0,0.5)' }}
                >
                  <Send size={15} />
                  {t(lang, 'send')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
