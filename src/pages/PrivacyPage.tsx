export function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <section className="relative pt-32 pb-20 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-500/10 via-transparent to-transparent" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">سياسة الخصوصية</h1>
          <p className="text-gray-400">آخر تحديث: يناير 2026</p>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="max-w-3xl mx-auto space-y-10">
          <div className="bg-[#111] border border-white/5 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-orange-500 mb-4">المقدمة</h2>
            <p className="text-gray-300 leading-relaxed">
              نحن في عدسة نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية. تشرح لك هذه السياسة كيفية جمع واستخدام وحماية معلوماتك عند استخدام موقعنا.
            </p>
          </div>

          <div className="bg-[#111] border border-white/5 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-orange-500 mb-4">جمع المعلومات</h2>
            <p className="text-gray-300 leading-relaxed mb-3">
              نقوم بجمع المعلومات التالية فقط عندما تقدمها لنا طوعاً:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 mr-4">
              <li>البريد الإلكتروني عند الاشتراك في النشرة الإخبارية</li>
              <li>الاسم عند التعليق على المقالات</li>
            </ul>
          </div>

          <div className="bg-[#111] border border-white/5 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-orange-500 mb-4">استخدام المعلومات</h2>
            <p className="text-gray-300 leading-relaxed">
              نستخدم المعلومات التي نجمعها فقط لإرسال النشرات الإخبارية التي اشتركت فيها، والرد على استفساراتك، وتحسين تجربتك على موقعنا.
            </p>
          </div>

          <div className="bg-[#111] border border-white/5 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-orange-500 mb-4">حماية المعلومات</h2>
            <p className="text-gray-300 leading-relaxed">
              نستخدم إجراءات أمنية متقدمة لحماية بياناتك من الوصول غير المصرح به أو الاستخدام أو الإفصاح. لكن لا توجد طريقة نقل عبر الإنترنت آمنة بنسبة 100%.
            </p>
          </div>

          <div className="bg-[#111] border border-white/5 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-orange-500 mb-4">ملفات الارتباط (Cookies)</h2>
            <p className="text-gray-300 leading-relaxed">
              نستخدم ملفات الارتباط لتحسين تجربتك على موقعنا. يمكنك التحكم في إعدادات ملفات الارتباط من خلال متصفحك.
            </p>
          </div>

          <div className="bg-[#111] border border-white/5 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-orange-500 mb-4">حقوقك</h2>
            <p className="text-gray-300 leading-relaxed mb-3">لك الحق في:</p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 mr-4">
              <li>طلب نسخة من بياناتك الشخصية</li>
              <li>طلب حذف بياناتك الشخصية</li>
              <li>إلغاء الاشتراك من النشرات الإخبارية في أي وقت</li>
            </ul>
          </div>

          <div className="bg-[#111] border border-white/5 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-orange-500 mb-4">التواصل معنا</h2>
            <p className="text-gray-300 leading-relaxed">
              لأي استفسارات حول سياسة الخصوصية، يرجى التواصل معنا عبر البريد الإلكتروني: hello@adasah.com
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
