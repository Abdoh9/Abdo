import React from 'react';
import { Code, Server, Smartphone, CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-black text-royal-900 dark:text-white mb-4">عن الأشراف</h1>
        <p className="text-xl text-gray-500 dark:text-gray-400">الرؤية الجديدة للتجارة الإلكترونية التقنية في العالم العربي.</p>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-800 mb-12 transition-colors">
        <h2 className="text-2xl font-bold text-royal-900 dark:text-white mb-6 border-b dark:border-gray-800 pb-4">لماذا هذا المتجر مختلف؟</h2>
        <div className="space-y-6 text-gray-700 dark:text-gray-300 leading-relaxed">
          <p>
            تأسس متجر "الأشراف" لخدمة الباحثين عن التميز التقني. نحن لا نبيع مجرد أجهزة، بل نقدم حلولاً تقنية متكاملة. 
            يتميز متجرنا بوجود "المستشار الذكي" الذي يستخدم أحدث تقنيات الذكاء الاصطناعي (Gemini) لمساعدتك في اتخاذ القرار الصحيح.
          </p>
        </div>
      </div>

      {/* Tech Recommendation Section (Answering the user prompt specifically) */}
      <div className="bg-royal-50 dark:bg-gray-900/50 rounded-3xl p-8 border border-royal-100 dark:border-gray-800">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-royal-900 dark:bg-royal-800 text-white p-2 rounded-lg">
            <Code size={24} />
          </div>
          <h2 className="text-2xl font-bold text-royal-900 dark:text-white">الرؤية التقنية: لماذا اخترنا React & Custom Code؟</h2>
        </div>
        
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          لبناء متجر مثل "الأشراف" يجمع بين الفخامة والذكاء الاصطناعي، كانت البرمجة الخاصة (Custom Development using React/Next.js) هي الخيار الأمثل مقارنة بالمنصات الجاهزة مثل Shopify أو WordPress. إليك الأسباب:
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border dark:border-gray-800">
            <div className="flex items-center gap-2 mb-3 text-gold-600 dark:text-gold-400">
              <Server size={20} />
              <h3 className="font-bold">حرية التكامل مع الذكاء الاصطناعي</h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              يتطلب دمج Gemini API وتخصيص "المستشار الذكي" بيئة مرنة لا توفرها المنصات الجاهزة بسهولة.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border dark:border-gray-800">
            <div className="flex items-center gap-2 mb-3 text-gold-600 dark:text-gold-400">
              <Smartphone size={20} />
              <h3 className="font-bold">أداء فائق وتجربة مستخدم (UX)</h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              نضمن سرعة تصفح عالية جداً وتحكم كامل في كل بكسل ليعكس هوية "الأشراف" الفاخرة.
            </p>
          </div>
          
           <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm md:col-span-2 border dark:border-gray-800">
            <div className="flex items-center gap-2 mb-3 text-gold-600 dark:text-gold-400">
              <CheckCircle size={20} />
              <h3 className="font-bold">الخلاصة</h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              إذا كنت تبحث عن بداية سريعة ورخيصة، فـ Shopify ممتاز. أما إذا كنت تبحث عن "براند" قوي، ميزات ذكية فريدة، وتحكم كامل مثل "الأشراف"، فالبرمجة الخاصة هي الاستثمار الصحيح.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;