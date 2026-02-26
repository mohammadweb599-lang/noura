import React from 'react';
import { BrainCircuitIcon, TargetIcon, TrendingUpIcon } from './icons';

type View = 'pricing' | 'auth';

interface LandingPageProps {
  onNavigate: (view: View) => void;
}

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="p-6 bg-white/50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 backdrop-blur-lg shadow-lg">
        <div className="flex items-center justify-center w-12 h-12 bg-sky-100 dark:bg-sky-900/50 rounded-lg mb-4">
            {icon}
        </div>
        <h3 className="text-lg font-bold mb-2 text-slate-800 dark:text-slate-100">{title}</h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm">{children}</p>
    </div>
);

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 md:space-y-24">
      {/* Hero Section */}
      <section className="text-center pt-16 pb-8">
        <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-slate-900 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
          <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-sky-400 opacity-20 blur-[100px]"></div>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          مسیر رتبه برتر شدن با <span className="text-sky-500 dark:text-sky-400">هوش مصنوعی</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-300">
          رتبه‌ساز پرو با تحلیل هوشمند عملکرد شما، آزمون‌های شخصی‌سازی شده می‌سازد و مسیر مطالعه شما را برای رسیدن به بهترین نتیجه بهینه می‌کند.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => onNavigate('auth')}
            className="px-8 py-3 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-700 transition-transform transform hover:scale-105"
          >
            ورود / ثبت‌نام
          </button>
          <button
            onClick={() => onNavigate('pricing')}
            className="px-8 py-3 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
          >
            مشاهده پلن‌ها
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section>
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">چرا رتبه‌ساز پرو؟</h2>
            <p className="mt-2 text-slate-500 dark:text-slate-400">ابزارهایی که برای موفقیت شما طراحی شده‌اند.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard icon={<BrainCircuitIcon className="w-6 h-6 text-sky-600 dark:text-sky-400"/>} title="آزمون‌ساز هوشمند">
                از هر متن، جزوه یا کتابی، در چند ثانیه آزمون‌های استاندارد و باکیفیت در سطوح مختلف تولید کنید.
            </FeatureCard>
            <FeatureCard icon={<TrendingUpIcon className="w-6 h-6 text-sky-600 dark:text-sky-400"/>} title="تحلیل و کارنامه جامع">
                پس از هر آزمون، داشبورد تحلیلی دقیقی از عملکردتان دریافت کنید. نقاط ضعف و قوت خود را بشناسید.
            </FeatureCard>
             <FeatureCard icon={<TargetIcon className="w-6 h-6 text-sky-600 dark:text-sky-400"/>} title="پیش‌بینی رتبه و مسیر پیشرفت">
                با الگوریتم‌های هوشمند، رتبه تخمینی خود در کنکور را ببینید و توصیه‌های شخصی‌سازی شده برای بهبود دریافت کنید.
            </FeatureCard>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;