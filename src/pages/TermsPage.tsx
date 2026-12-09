export function TermsPage() {
  return (
    <div className="min-h-screen">
      <section className="relative pt-32 pb-20 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-500/10 via-transparent to-transparent" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">شروط الخدمة</h1>
          <p className="text-gray-400">آخر تحديث: يناير 2026</p>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="max-w-3xl mx-auto space-y-10">
          <div className="bg-[#111] border border-white/5 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-orange-500 mb-4">القبول بالشروط</h2>
            <p className="text-gray-300 leading-relaxed">
              باستخدامك لموقع عدسة، فإنك توافق على هذه الشروط والأحكام. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام الموقع.
            </p>
          </div>

          <div className="bg-[#111] border border-white/5 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-orange-500 mb-4">استخدام المحتوى</h2>
            <p className="text-gray-300 leading-relaxed mb-3">
              جميع المقالات والمحتوى المنشور على عدسة محمي بحقوق الطبع والنشر. يُسمح لك بـ:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 mr-4">
              <li>قراءة المحتوى للاستخدام الشخصي</li>
              <li>مشاركة المقالات عبر وسائل التواصل الاجتماعي</li>
              <li>الاقتباس مع ذكر المصدر</li>
            </ul>
          </div>

          <div className="bg-[#111] border border-white/5 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-orange-500 mb-4">المسؤولية</h2>
            <p className="text-gray-300 leading-relaxed">
              المحتوى المقدم على عدسة هو لأغراض تعليمية فقط. نحن غير مسؤولين عن أي أضرار ناتجة عن استخدام المعلومات المنشورة. يُنصح دائماً باستشارة المتخصصين.
            </p>
          </div>

          <div className="bg-[#111] border border-white/5 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-orange-500 mb-4">الروابط الخارجية</h2>
            <p className="text-gray-300 leading-relaxed">
              قد يحتوي الموقع على روابط لمواقع أخرى. نحن غير مسؤولين عن محتوى أو سياسات الخصوصية لهذه المواقع الخارجية.
            </p>
          </div>

          <div className="bg-[#111] border border-white/5 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-orange-500 mb-4">تعديل الشروط</h2>
            <p className="text-gray-300 leading-relaxed">
              نحتفظ بحق تعديل هذه الشروط في أي وقت. سيتم نشر أي تغييرات على هذه الصفحة. استمرارك في استخدام الموقع بعد التعديلات يمثل قبولك للشروط المحدثة.
            </p>
          </div>

          <div className="bg-[#111] border border-white/5 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-orange-500 mb-4">التواصل</h2>
            <p className="text-gray-300 leading-relaxed">
              لأي استفسارات حول شروط الخدمة، يرجى التواصل معنا عبر البريد الإلكتروني: hello@adasah.com
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
