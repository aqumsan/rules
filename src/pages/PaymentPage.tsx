import { useState } from 'react'
import {
  CreditCard, CheckCircle, Tag, Shield, Clock, Users,
  ChevronLeft, AlertCircle, Smartphone, Apple, Banknote,
} from 'lucide-react'
import { useApp } from '../context'
import { courses } from '../data'

/* ─── Discount codes ─── */
const DISCOUNT_CODES: Record<string, { pct: number; label: string }> = {
  FIRST30:     { pct: 30, label: 'خصم المستخدم الجديد 30%' },
  SUMMER25:    { pct: 25, label: 'عرض الصيف 25%' },
  VIP50:       { pct: 50, label: 'خصم VIP خاص 50%' },
  INSTITUTE10: { pct: 10, label: 'خصم معهد لسان الشرق 10%' },
  CHINESE15:   { pct: 15, label: 'يوم اللغة الصيني 15%' },
}

type PayMethod = 'card' | 'mada' | 'stc' | 'apple'

export default function PaymentPage() {
  const { lang, selectedCourseId, setPage, isLoggedIn, setShowAuth } = useApp()

  const course = courses.find(c => c.id === selectedCourseId) ?? courses[0]

  /* ─── State ─── */
  const [method, setMethod]         = useState<PayMethod>('card')
  const [discountCode, setDiscountCode] = useState('')
  const [appliedDiscount, setAppliedDiscount] = useState<{ pct: number; label: string } | null>(null)
  const [discountError, setDiscountError]     = useState('')
  const [discountSuccess, setDiscountSuccess] = useState('')
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '', name: '' })
  const [agreed, setAgreed] = useState(false)
  const [paying, setPaying] = useState(false)
  const [paid, setPaid] = useState(false)
  const [orderNum] = useState(() => `LSQ-${Date.now().toString().slice(-8)}`)

  /* ─── Price calculation ─── */
  const original  = course.price
  const discount  = appliedDiscount ? Math.round(original * appliedDiscount.pct / 100) : 0
  const total     = original - discount

  /* ─── Apply discount code ─── */
  const applyDiscount = () => {
    const code = discountCode.trim().toUpperCase()
    if (!code) { setDiscountError('الرجاء إدخال كود الخصم'); return }
    const found = DISCOUNT_CODES[code]
    if (!found) {
      setDiscountError('كود الخصم غير صحيح أو منتهي الصلاحية')
      setAppliedDiscount(null)
      setDiscountSuccess('')
    } else {
      setAppliedDiscount(found)
      setDiscountError('')
      setDiscountSuccess(`✓ تم تطبيق ${found.label}`)
    }
  }

  /* ─── Card number formatter ─── */
  const fmtCard = (v: string) =>
    v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()

  /* ─── Expiry formatter ─── */
  const fmtExpiry = (v: string) => {
    const d = v.replace(/\D/g, '').slice(0, 4)
    return d.length > 2 ? `${d.slice(0,2)}/${d.slice(2)}` : d
  }

  /* ─── Pay ─── */
  const handlePay = () => {
    if (!isLoggedIn) { setShowAuth('register'); return }
    if (!agreed) return
    setPaying(true)
    setTimeout(() => { setPaying(false); setPaid(true) }, 2200)
  }

  /* ─── SUCCESS SCREEN ─── */
  if (paid) {
    return (
      <div className="min-h-screen pt-20 pb-16 flex items-center justify-center px-4">
        <div
          className="w-full max-w-lg rounded-3xl p-10 text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(229,201,153,0.08), rgba(50,0,0,0.6))',
            border: '1px solid rgba(229,201,153,0.3)',
            backdropFilter: 'blur(16px)',
          }}
        >
          {/* Animated checkmark */}
          <div className="relative inline-flex items-center justify-center mb-6">
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #c9a96e, #e5c999)', boxShadow: '0 0 60px rgba(229,201,153,0.4)' }}
            >
              <CheckCircle size={44} style={{ color: '#161616' }} />
            </div>
          </div>

          <h2 className="text-2xl font-black mb-1" style={{ color: '#e5c999' }}>تم الدفع بنجاح! 🎉</h2>
          <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>
            مبروك! تم تسجيلك في الدورة بنجاح
          </p>

          <div className="rounded-2xl p-5 mb-6 text-right" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(229,201,153,0.15)' }}>
            <div className="flex justify-between text-xs mb-3" style={{ color: 'rgba(229,201,153,0.7)' }}>
              <span style={{ color: '#ffffff' }} className="font-bold">{course.name[lang]}</span>
              <span className="font-bold" style={{ color: '#e5c999' }}>{total.toLocaleString()} ر.س</span>
            </div>
            {[
              { label: 'رقم الطلب', value: orderNum },
              { label: 'طريقة الدفع', value: method === 'card' ? 'بطاقة بنكية' : method === 'mada' ? 'مدى' : method === 'stc' ? 'STC Pay' : 'Apple Pay' },
              { label: 'تاريخ البدء', value: course.startDate },
            ].map(r => (
              <div key={r.label} className="flex justify-between text-xs py-1.5 border-b" style={{ borderColor: 'rgba(229,201,153,0.08)', color: 'rgba(255,255,255,0.55)' }}>
                <span style={{ color: '#e5c999' }}>{r.label}</span>
                <span dir="ltr">{r.value}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => setPage('profile')}
              className="w-full py-3.5 rounded-xl font-bold text-base btn-gold"
            >
              اذهب إلى دوراتي
            </button>
            <button
              onClick={() => setPage('courses')}
              className="w-full py-3 rounded-xl text-sm font-medium btn-outline"
            >
              تصفح المزيد من الدورات
            </button>
          </div>
        </div>
      </div>
    )
  }

  /* ─── PAYMENT FORM ─── */
  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Page header */}
      <div
        className="py-8 mb-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(229,201,153,0.1) 0%, rgba(50,0,0,0.8) 100%)' }}
      >
        <div className="max-w-5xl mx-auto px-4">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs mb-3" style={{ color: 'rgba(229,201,153,0.6)' }}>
            <button onClick={() => setPage('home')} style={{ color: '#e5c999' }}>الرئيسية</button>
            <span>/</span>
            <button onClick={() => setPage('courses')} style={{ color: 'rgba(229,201,153,0.7)' }}>الدورات</button>
            <span>/</span>
            <button onClick={() => setPage('course-detail')} style={{ color: 'rgba(229,201,153,0.7)' }}>{course.name[lang]}</button>
            <span>/</span>
            <span style={{ color: 'rgba(255,255,255,0.5)' }}>الدفع</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black" style={{ color: '#ffffff' }}>
            إتمام <span className="text-gold-gradient">عملية الدفع</span>
          </h1>
          <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.5)' }}>
            أنت على بعد خطوة واحدة من بدء رحلتك في تعلم اللغة الصينية
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* ── LEFT: Order Summary ── */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {/* Course card */}
            <div className="glass-card rounded-2xl overflow-hidden">
              <div className="relative h-36 overflow-hidden" style={{ background: '#4a0000' }}>
                <img src={course.image} alt={course.name[lang]} className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(50,0,0,0.85) 0%, transparent 60%)' }} />
                <div className="absolute bottom-3 right-3 left-3">
                  <span className="badge text-xs mb-1" style={{ background: '#700000', color: '#e5c999' }}>
                    {course.number}
                  </span>
                  <div className="font-bold text-sm leading-snug" style={{ color: '#ffffff' }}>{course.name[lang]}</div>
                </div>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-3 gap-2 text-center mb-4">
                  {[
                    { icon: Clock, v: `${course.hours}`, u: 'ساعة' },
                    { icon: Users, v: `${course.enrolled}`, u: 'متدرب' },
                    { icon: CheckCircle, v: `${course.minPassGrade}%`, u: 'للاجتياز' },
                  ].map(({ icon: Icon, v, u }) => (
                    <div key={u} className="rounded-lg py-2" style={{ background: 'rgba(0,0,0,0.25)' }}>
                      <Icon size={12} className="mx-auto mb-0.5" style={{ color: '#e5c999' }} />
                      <div className="text-xs font-bold" style={{ color: '#ffffff' }}>{v}</div>
                      <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px' }}>{u}</div>
                    </div>
                  ))}
                </div>
                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  يبدأ {course.startDate} • ينتهي {course.endDate}
                </div>
              </div>
            </div>

            {/* Discount code */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Tag size={15} style={{ color: '#e5c999' }} />
                <h3 className="font-bold text-sm" style={{ color: '#e5c999' }}>كود الخصم</h3>
              </div>
              <div className="flex gap-2 mb-2">
                <input
                  className="input-field flex-1"
                  value={discountCode}
                  onChange={e => {
                    setDiscountCode(e.target.value.toUpperCase())
                    setDiscountError('')
                    setDiscountSuccess('')
                  }}
                  placeholder="أدخل كود الخصم"
                  dir="ltr"
                  style={{ letterSpacing: '0.1em', fontWeight: 600 }}
                />
                <button
                  onClick={applyDiscount}
                  className="px-4 py-2 rounded-lg text-sm font-bold flex-shrink-0 btn-gold"
                >
                  تطبيق
                </button>
              </div>
              {discountError && (
                <div className="flex items-center gap-1.5 text-xs" style={{ color: '#f87171' }}>
                  <AlertCircle size={12} /> {discountError}
                </div>
              )}
              {discountSuccess && (
                <div className="flex items-center gap-1.5 text-xs font-medium" style={{ color: '#4ade80' }}>
                  {discountSuccess}
                </div>
              )}
              <div className="mt-3 pt-3 border-t text-xs" style={{ borderColor: 'rgba(229,201,153,0.1)', color: 'rgba(255,255,255,0.35)' }}>
                جرّب: FIRST30 • SUMMER25 • VIP50
              </div>
            </div>

            {/* Price summary */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-bold text-sm mb-4" style={{ color: '#e5c999' }}>ملخص السعر</h3>
              <div className="flex flex-col gap-2 text-sm">
                <div className="flex justify-between" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  <span>سعر الدورة</span>
                  <span>{original.toLocaleString()} ر.س</span>
                </div>
                {appliedDiscount && (
                  <div className="flex justify-between" style={{ color: '#4ade80' }}>
                    <span>الخصم ({appliedDiscount.pct}%)</span>
                    <span>- {discount.toLocaleString()} ر.س</span>
                  </div>
                )}
                <div className="flex justify-between font-black text-lg pt-3 border-t" style={{ borderColor: 'rgba(229,201,153,0.15)', color: '#e5c999' }}>
                  <span>المجموع</span>
                  <span>{total.toLocaleString()} ر.س</span>
                </div>
              </div>
              {appliedDiscount && (
                <div className="mt-3 p-2 rounded-lg text-center text-xs font-bold" style={{ background: 'rgba(74,222,128,0.1)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.2)' }}>
                  وفّرت {discount.toLocaleString()} ر.س 🎉
                </div>
              )}
            </div>

            {/* Security badge */}
            <div className="flex items-center gap-2 text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
              <Shield size={13} style={{ color: '#e5c999' }} />
              <span>مدفوعاتك محمية بتشفير SSL 256-bit</span>
            </div>
          </div>

          {/* ── RIGHT: Payment Form ── */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            {/* Payment method selector */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-bold text-sm mb-4" style={{ color: '#e5c999' }}>طريقة الدفع</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-2">
                {([
                  { id: 'card' as const,  Icon: CreditCard,  label: 'بطاقة بنكية',   sub: 'Visa / Mastercard' },
                  { id: 'mada' as const,  Icon: Banknote,    label: 'مدى',            sub: 'بطاقة مدى' },
                  { id: 'stc' as const,   Icon: Smartphone,  label: 'STC Pay',        sub: 'محفظة STC' },
                  { id: 'apple' as const, Icon: Apple,       label: 'Apple Pay',      sub: 'Apple Pay' },
                ] as const).map(({ id, Icon, label, sub }) => (
                  <button
                    key={id}
                    onClick={() => setMethod(id)}
                    className="flex flex-col items-center gap-1.5 py-4 rounded-xl transition-all text-center"
                    style={{
                      background: method === id ? 'rgba(229,201,153,0.12)' : 'rgba(0,0,0,0.2)',
                      border: method === id ? '2px solid #e5c999' : '2px solid rgba(229,201,153,0.1)',
                    }}
                  >
                    <Icon size={22} style={{ color: method === id ? '#e5c999' : 'rgba(255,255,255,0.5)' }} />
                    <span className="text-xs font-bold" style={{ color: method === id ? '#e5c999' : 'rgba(255,255,255,0.6)' }}>{label}</span>
                    <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '9px' }}>{sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Card form */}
            {method === 'card' || method === 'mada' ? (
              <div className="glass-card rounded-2xl p-5">
                <h3 className="font-bold text-sm mb-4" style={{ color: '#e5c999' }}>
                  {method === 'card' ? 'بيانات البطاقة الائتمانية' : 'بيانات بطاقة مدى'}
                </h3>

                {/* Card visual */}
                <div
                  className="rounded-2xl p-5 mb-5 relative overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, #4a0000 0%, #700000 50%, #900000 100%)',
                    border: '1px solid rgba(229,201,153,0.3)',
                    minHeight: '160px',
                  }}
                >
                  <div className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 80% 20%, rgba(229,201,153,0.12) 0%, transparent 60%)' }} />
                  <div className="flex justify-between items-start mb-8">
                    <div className="font-chinese text-2xl font-bold opacity-40" style={{ color: '#e5c999' }}>东</div>
                    <div className="w-10 h-7 rounded-md opacity-60" style={{ background: 'linear-gradient(135deg, #c9a96e, #e5c999)' }} />
                  </div>
                  <div className="font-mono text-lg tracking-widest mb-3" style={{ color: card.number || 'rgba(255,255,255,0.3)' }}>
                    {card.number || '•••• •••• •••• ••••'}
                  </div>
                  <div className="flex justify-between text-xs">
                    <div>
                      <div style={{ color: 'rgba(229,201,153,0.6)', fontSize: '9px' }}>اسم حامل البطاقة</div>
                      <div style={{ color: card.name ? '#ffffff' : 'rgba(255,255,255,0.3)' }}>{card.name || 'FULL NAME'}</div>
                    </div>
                    <div>
                      <div style={{ color: 'rgba(229,201,153,0.6)', fontSize: '9px' }}>تاريخ الانتهاء</div>
                      <div style={{ color: card.expiry ? '#ffffff' : 'rgba(255,255,255,0.3)' }}>{card.expiry || 'MM/YY'}</div>
                    </div>
                  </div>
                </div>

                {/* Form fields */}
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.7)' }}>رقم البطاقة *</label>
                    <input
                      className="input-field"
                      value={card.number}
                      onChange={e => setCard({ ...card, number: fmtCard(e.target.value) })}
                      placeholder="1234 5678 9012 3456"
                      dir="ltr"
                      style={{ letterSpacing: '0.1em', fontFamily: 'monospace' }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.7)' }}>اسم حامل البطاقة *</label>
                    <input
                      className="input-field"
                      value={card.name}
                      onChange={e => setCard({ ...card, name: e.target.value.toUpperCase() })}
                      placeholder="KHALID AL-MANSOUR"
                      dir="ltr"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.7)' }}>تاريخ الانتهاء *</label>
                      <input
                        className="input-field"
                        value={card.expiry}
                        onChange={e => setCard({ ...card, expiry: fmtExpiry(e.target.value) })}
                        placeholder="MM/YY"
                        dir="ltr"
                        maxLength={5}
                        style={{ fontFamily: 'monospace' }}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.7)' }}>CVV *</label>
                      <input
                        className="input-field"
                        value={card.cvv}
                        onChange={e => setCard({ ...card, cvv: e.target.value.replace(/\D/g,'').slice(0,4) })}
                        placeholder="•••"
                        dir="ltr"
                        maxLength={4}
                        style={{ fontFamily: 'monospace', letterSpacing: '0.2em' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* QR / App pay screen */
              <div className="glass-card rounded-2xl p-8 text-center">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'linear-gradient(135deg, #c9a96e, #e5c999)' }}
                >
                  {method === 'stc' ? <Smartphone size={36} style={{ color: '#161616' }} /> : <Apple size={36} style={{ color: '#161616' }} />}
                </div>
                <h4 className="font-bold mb-2" style={{ color: '#e5c999' }}>
                  {method === 'stc' ? 'الدفع عبر STC Pay' : 'الدفع عبر Apple Pay'}
                </h4>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {method === 'stc'
                    ? 'سيتم توجيهك إلى تطبيق STC Pay لإتمام عملية الدفع'
                    : 'سيتم تفعيل Apple Pay عند الضغط على زر الدفع'}
                </p>
              </div>
            )}

            {/* Order summary (compact, mobile-friendly) */}
            <div className="glass-card rounded-2xl p-4">
              <div className="flex justify-between items-center text-sm mb-2">
                <span style={{ color: 'rgba(255,255,255,0.6)' }}>السعر الأصلي</span>
                <span style={{ color: 'rgba(255,255,255,0.6)' }}>{original.toLocaleString()} ر.س</span>
              </div>
              {appliedDiscount && (
                <div className="flex justify-between items-center text-sm mb-2">
                  <span style={{ color: '#4ade80' }}>{appliedDiscount.label}</span>
                  <span style={{ color: '#4ade80' }}>- {discount.toLocaleString()} ر.س</span>
                </div>
              )}
              <div className="flex justify-between items-center font-black text-xl pt-3 border-t" style={{ borderColor: 'rgba(229,201,153,0.15)', color: '#e5c999' }}>
                <span>الإجمالي المستحق</span>
                <span>{total.toLocaleString()} ر.س</span>
              </div>
            </div>

            {/* Terms agreement */}
            <label className="flex items-start gap-3 cursor-pointer">
              <div
                onClick={() => setAgreed(!agreed)}
                className="w-5 h-5 rounded-md flex-shrink-0 flex items-center justify-center mt-0.5 transition-all cursor-pointer"
                style={{
                  background: agreed ? '#e5c999' : 'rgba(0,0,0,0.3)',
                  border: agreed ? '2px solid #e5c999' : '2px solid rgba(229,201,153,0.3)',
                }}
              >
                {agreed && <CheckCircle size={13} style={{ color: '#161616' }} />}
              </div>
              <span className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                أوافق على{' '}
                <span style={{ color: '#e5c999', textDecoration: 'underline', cursor: 'pointer' }}>شروط الاستخدام</span>
                {' '}و{' '}
                <span style={{ color: '#e5c999', textDecoration: 'underline', cursor: 'pointer' }}>سياسة الخصوصية</span>
                {' '}وسياسة الاسترداد الخاصة بمعهد لسان الشرق للغة الصينية
              </span>
            </label>

            {/* Pay button */}
            <button
              onClick={handlePay}
              disabled={!agreed || paying}
              className="w-full py-4 rounded-2xl font-black text-lg transition-all relative overflow-hidden"
              style={{
                background: agreed
                  ? 'linear-gradient(135deg, #c9a96e, #e5c999, #c9a96e)'
                  : 'rgba(229,201,153,0.2)',
                color: agreed ? '#161616' : 'rgba(255,255,255,0.3)',
                boxShadow: agreed ? '0 8px 40px rgba(229,201,153,0.4)' : 'none',
                backgroundSize: '200% 100%',
                cursor: agreed ? 'pointer' : 'not-allowed',
              }}
            >
              {paying ? (
                <span className="flex items-center justify-center gap-3">
                  <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  جارٍ معالجة الدفع...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Shield size={18} />
                  ادفع الآن — {total.toLocaleString()} ر.س
                </span>
              )}
            </button>

            {/* Back link */}
            <button
              onClick={() => setPage('course-detail')}
              className="flex items-center justify-center gap-1.5 text-sm transition-all"
              style={{ color: 'rgba(229,201,153,0.6)' }}
            >
              <ChevronLeft size={14} />
              العودة إلى تفاصيل الدورة
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
