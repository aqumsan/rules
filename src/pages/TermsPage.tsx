import React from 'react';
import { ShieldCheck, FileText, Lock, RefreshCw, AlertCircle, HelpCircle } from 'lucide-react';

export default function TermsPage() {
  const sections = [
    {
      icon: FileText,
      title: '1. مقدمة عامة',
      content: 'أهلاً بك في معهد لسان الشرق للغة الصينية. من خلال تصفحك أو استخدامك لهذه المنصة أو تسجيلك في أي من الدورات والخدمات، فإنك توافق تماماً على الالتزام بهذه الشروط والأحكام وتعتبر ملزمة قانونياً لك.'
    },
    {
      icon: ShieldCheck,
      title: '2. حقوق الملكية الفكرية',
      content: 'جميع المحتويات المرئية، المسموعة، المكتوبة، المناهج التعليمية، التصاميم، والشعارات الموجودة على المنصة هي ملك حصري لمعهد لسان الشرق، ومحمية بموجب قوانين الملكية الفكرية. لا يحق لأي شخص نسخ أو إعادة نشر أو استغلال المحتويات بأي شكل دون إذن خطي مسبق.'
    },
    {
      icon: Lock,
      title: '3. الحسابات وتسجيل المستخدمين',
      content: 'عند إنشاء حساب على المنصة، يجب عليك تقديم معلومات صحيحة ودقيقة ومحدثة. أنت المسؤول الوحيد عن الحفاظ على سرية معلومات حسابك وكلمة المرور، وعن جميع الأنشطة التي تحدث من خلال حسابك.'
    },
    {
      icon: RefreshCw,
      title: '4. سياسة الإلغاء والاسترجاع',
      content: 'يخضع استرجاع الرسوم أو إلغاء الاشتراكات في الدورات التعليمية للسياسات المعتمدة بالمعهد وقت التسجيل، وتتم مراجعة الطلبات الفردية وفقاً للشروط المحددة لكل برنامج تدريبي أو خدمة مقدمة.'
    },
    {
      icon: AlertCircle,
      title: '5. إخلاء المسؤولية',
      content: 'يسعى معهد لسان الشرق دائماً لتقديم محتوى تعليمي عالي الجودة ودقيق، إلا أننا لا نضمن أن تكون المنصة خالية تماماً من الأخطاء التقنية أو الانقطاعات المفاجئة، ولا نتحمل المسؤولية عن أي خسائر مباشرة أو غير مباشرة ناتجة عن استخدام الموقع.'
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 max-w-5xl mx-auto" style={{ color: '#fff' }}>
      {/* رأس الصفحة */}
      <div className="text-center mb-12">
        <div 
          className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 shadow-lg"
          style={{ background: 'rgba(229,201,153,0.15)', border: '1px solid rgba(229,201,153,0.3)', color: '#e5c999' }}
        >
          <ShieldCheck size={32} />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: '#e5c999' }}>
          الشروط والأحكام
        </h1>
        <p className="text-sm md:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
          يرجى قراءة هذه الشروط والأحكام بعناية قبل استخدام منصة معهد لسان الشرق للغة الصينية لضمان فهم حقوقك وواجباتك.
        </p>
      </div>

      {/* محتوى البنود على شكل بطاقات أنيقة */}
      <div className="space-y-6">
        {sections.map((section, index) => {
          const IconComponent = section.icon;
          return (
            <div 
              key={index}
              className="p-6 md:p-8 rounded-2xl transition-all duration-300 hover:border-opacity-60"
              style={{
                background: 'rgba(60, 0, 0, 0.6)',
                border: '1px solid rgba(229,201,153,0.2)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div className="flex items-start gap-4">
                <div 
                  className="p-3 rounded-xl flex-shrink-0 mt-1"
                  style={{ background: 'rgba(229,201,153,0.1)', color: '#e5c999' }}
                >
                  <IconComponent size={22} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: '#e5c999' }}>
                    {section.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                    {section.content}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* صندوق المساعدة أسفل الصفحة */}
      <div 
        className="mt-12 p-6 rounded-2xl text-center flex flex-col sm:flex-row items-center justify-between gap-4"
        style={{
          background: 'rgba(40, 0, 0, 0.8)',
          border: '1px dashed rgba(229,201,153,0.4)',
        }}
      >
        <div className="flex items-center gap-3 text-right">
          <div className="p-2.5 rounded-lg" style={{ background: 'rgba(229,201,153,0.1)', color: '#e5c999' }}>
            <HelpCircle size={24} />
          </div>
          <div>
            <h4 className="font-bold text-base" style={{ color: '#e5c999' }}>لديك استفسار حول هذه الشروط؟</h4>
            <p className="text-xs text-gray-400">فريق الدعم لدينا مستعد دائماً للإجابة على تساؤلاتك.</p>
          </div>
        </div>
        <a 
          href="/contact" 
          className="px-6 py-2.5 rounded-xl text-sm font-bold transition-all"
          style={{ background: '#e5c999', color: '#3a0000' }}
        >
          اتصل بنا
        </a>
      </div>
    </div>
  );
}