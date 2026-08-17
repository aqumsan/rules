import { useState } from 'react'
import { X, Eye, EyeOff, User, Lock, Mail, Phone, CreditCard } from 'lucide-react'
import { useApp } from '../context'
import { t } from '../i18n'

export function AuthModal() {
  const { lang, showAuth, setShowAuth, setIsLoggedIn, setPage } = useApp()
  const [mode, setMode] = useState<'login' | 'register'>(showAuth ?? 'login')
  const [showPass, setShowPass] = useState(false)
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    nationalId: '',
    fullNameAr: '',
    gender: 'male',
    phone: '',
    email: '',
    city: '',
    password: '',
    confirmPassword: '',
  })

  if (!showAuth) return null

  const handleClose = () => setShowAuth(null)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoggedIn(true)
    setShowAuth(null)
    setPage('profile')
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 2) { setStep(2); return }
    setIsLoggedIn(true)
    setShowAuth(null)
    setPage('profile')
  }

  const inputClass = "input-field"

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
      onClick={e => e.target === e.currentTarget && handleClose()}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
        style={{ background: '#700000', border: '1px solid rgba(229,201,153,0.3)', maxHeight: '90vh', overflowY: 'auto' }}
      >
        {/* Header */}
        <div
          className="px-6 py-5 flex items-center justify-between"
          style={{ background: 'linear-gradient(135deg, rgba(60,0,0,0.9), rgba(112,0,0,0.8))', borderBottom: '1px solid rgba(229,201,153,0.15)' }}
        >
          <div>
            <h2 className="text-xl font-bold" style={{ color: '#e5c999' }}>
              {mode === 'login' ? t(lang, 'login_title') : t(lang, 'register_title')}
            </h2>
            {mode === 'register' && (
              <p className="text-xs mt-1" style={{ color: 'rgba(229,201,153,0.7)' }}>
                الخطوة {step} من 2
              </p>
            )}
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
            style={{ background: 'rgba(229,201,153,0.1)', color: '#e5c999' }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b" style={{ borderColor: 'rgba(229,201,153,0.15)' }}>
          {(['login', 'register'] as const).map(m => (
            <button
              key={m}
              onClick={() => { setMode(m); setStep(1) }}
              className="flex-1 py-3 text-sm font-semibold transition-all"
              style={{
                color: mode === m ? '#e5c999' : 'rgba(255,255,255,0.5)',
                borderBottom: mode === m ? '2px solid #e5c999' : '2px solid transparent',
                background: mode === m ? 'rgba(229,201,153,0.08)' : 'transparent',
              }}
            >
              {m === 'login' ? t(lang, 'login_title') : t(lang, 'register_title')}
            </button>
          ))}
        </div>

        <div className="p-6">
          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.9)' }}>
                  {t(lang, 'email')}
                </label>
                <div className="relative">
                  <input
                    type="email"
                    className={inputClass}
                    placeholder="example@email.com"
                    required
                    style={{ paddingRight: '40px' }}
                  />
                  <Mail size={15} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'rgba(229,201,153,0.6)' }} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.9)' }}>
                  {t(lang, 'password')}
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    className={inputClass}
                    placeholder="••••••••"
                    required
                    style={{ paddingRight: '40px', paddingLeft: '40px' }}
                  />
                  <Lock size={15} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'rgba(229,201,153,0.6)' }} />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute left-3 top-1/2 -translate-y-1/2"
                    style={{ color: 'rgba(229,201,153,0.6)' }}
                  >
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl font-bold text-sm mt-2 transition-all shadow-lg"
                style={{ background: 'linear-gradient(135deg, rgba(112, 0, 0, 0.6), rgb(2, 2, 73))', color: '#fff' }}
              >
                {t(lang, 'login_btn')}
              </button>

              <p className="text-center text-xs mt-2">
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  style={{ color: '#e5c999', textDecoration: 'underline' }}
                >
                  {t(lang, 'no_account')}
                </button>
              </p>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="flex flex-col gap-4">
              {step === 1 ? (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.9)' }}>
                      {t(lang, 'national_id')} *
                    </label>
                    <div className="relative">
                      <input
                        className={inputClass}
                        value={form.nationalId}
                        onChange={e => setForm({ ...form, nationalId: e.target.value })}
                        placeholder="1234567890"
                        required
                        style={{ paddingRight: '40px' }}
                        dir="ltr"
                      />
                      <CreditCard size={15} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'rgba(229,201,153,0.6)' }} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.9)' }}>
                      {t(lang, 'full_name_ar')} *
                    </label>
                    <div className="relative">
                      <input
                        className={inputClass}
                        value={form.fullNameAr}
                        onChange={e => setForm({ ...form, fullNameAr: e.target.value })}
                        placeholder="الاسم الأول الثاني الثالث الرابع"
                        required
                        style={{ paddingRight: '40px' }}
                      />
                      <User size={15} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'rgba(229,201,153,0.6)' }} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.9)' }}>
                      {t(lang, 'gender')} *
                    </label>
                    <div className="flex gap-3">
                      {['male', 'female'].map(g => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setForm({ ...form, gender: g })}
                          className="flex-1 py-2.5 rounded-lg text-sm font-medium transition-all"
                          style={{
                            background: form.gender === g ? 'rgba(229,201,153,0.2)' : 'rgba(0,0,0,0.2)',
                            color: form.gender === g ? '#e5c999' : 'rgba(255,255,255,0.6)',
                            border: form.gender === g ? '1px solid #e5c999' : '1px solid rgba(255,255,255,0.1)',
                          }}
                        >
                          {g === 'male' ? t(lang, 'male') : t(lang, 'female')}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.9)' }}>
                      {t(lang, 'phone')} *
                    </label>
                    <div className="relative">
                      <input
                        className={inputClass}
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })}
                        placeholder="05XXXXXXXX"
                        required
                        dir="ltr"
                        style={{ paddingRight: '40px' }}
                      />
                      <Phone size={15} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'rgba(229,201,153,0.6)' }} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.9)' }}>
                      {t(lang, 'city')} *
                    </label>
                    <select
                      className={`${inputClass} select-field`}
                      value={form.city}
                      onChange={e => setForm({ ...form, city: e.target.value })}
                      required
                    >
                      <option value="">-- اختر المدينة --</option>
                      {['الرياض', 'جدة', 'مكة المكرمة', 'المدينة المنورة', 'الدمام', 'أبها', 'تبوك', 'القصيم'].map(c => (
                        <option key={c} value={c} style={{ background: '#700000', color: '#fff' }}>{c}</option>
                      ))}
                    </select>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.9)' }}>
                      {t(lang, 'email')} *
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        className={inputClass}
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        placeholder="example@email.com"
                        required
                        dir="ltr"
                        style={{ paddingRight: '40px' }}
                      />
                      <Mail size={15} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'rgba(229,201,153,0.6)' }} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.9)' }}>
                      {t(lang, 'password')} *
                    </label>
                    <div className="relative">
                      <input
                        type={showPass ? 'text' : 'password'}
                        className={inputClass}
                        value={form.password}
                        onChange={e => setForm({ ...form, password: e.target.value })}
                        placeholder="••••••••"
                        required
                        dir="ltr"
                        style={{ paddingRight: '40px', paddingLeft: '40px' }}
                      />
                      <Lock size={15} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'rgba(229,201,153,0.6)' }} />
                      <button
                        type="button"
                        onClick={() => setShowPass(!showPass)}
                        className="absolute left-3 top-1/2 -translate-y-1/2"
                        style={{ color: 'rgba(229,201,153,0.6)' }}
                      >
                        {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(229,201,153,0.9)' }}>
                      {t(lang, 'confirm_password')} *
                    </label>
                    <div className="relative">
                      <input
                        type="password"
                        className={inputClass}
                        value={form.confirmPassword}
                        onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                        placeholder="••••••••"
                        required
                        dir="ltr"
                        style={{ paddingRight: '40px' }}
                      />
                      <Lock size={15} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'rgba(229,201,153,0.6)' }} />
                    </div>
                  </div>
                </>
              )}

              <div className="flex gap-3 mt-2">
                {step === 2 && (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 rounded-xl font-medium text-sm transition-all"
                    style={{ border: '1px solid rgba(229,201,153,0.4)', color: '#e5c999', background: 'rgba(0,0,0,0.1)' }}
                  >
                    السابق
                  </button>
                )}
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl font-bold text-sm transition-all shadow-lg"
                  style={{ background: 'linear-gradient(135deg, rgba(112, 0, 0, 0.6), rgb(2, 2, 73))', color: '#fff' }}
                >
                  {step === 1 ? 'التالي' : t(lang, 'register_btn')}
                </button>
              </div>

              <p className="text-center text-xs mt-2">
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  style={{ color: '#e5c999', textDecoration: 'underline' }}
                >
                  {t(lang, 'have_account')}
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}