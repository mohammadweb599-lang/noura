import React from 'react';
import { PricingPlan } from '../types';
import { ShieldCheckIcon } from './icons';

const plans: PricingPlan[] = [
    {
        name: 'پایه',
        price: 'رایگان',
        priceDescription: 'برای شروع',
        features: [
            'ساخت ۵ آزمون در ماه',
            'حداکثر ۱۰ سوال در هر آزمون',
            'تحلیل ساده عملکرد',
            'دسترسی محدود به بانک سوالات',
        ],
        isFeatured: false,
    },
    {
        name: 'پرو',
        price: '۹۹,۰۰۰',
        priceDescription: 'تومان / ماه',
        features: [
            'ساخت نامحدود آزمون',
            'حداکثر ۵۰ سوال در هر آزمون',
            'تحلیل جامع با هوش مصنوعی',
            'پیش‌بینی رتبه کنکور',
            'توصیه‌های هوشمند شخصی‌سازی شده',
            'پشتیبانی اولویت‌دار',
        ],
        isFeatured: true,
    },
    {
        name: 'خانوادگی',
        price: '۲۴۹,۰۰۰',
        priceDescription: 'تومان / ماه',
        features: [
            'تمام ویژگی‌های پلن پرو',
            'برای ۳ دانش‌آموز',
            'داشبورد والدین برای پیگیری پیشرفت',
            'گزارش‌های هفتگی عملکرد',
        ],
        isFeatured: false,
    }
];

interface PricingPageProps {
    onSelectPlan: (plan: PricingPlan) => void;
}

const PricingPage: React.FC<PricingPageProps> = ({ onSelectPlan }) => {
    return (
        <div className="max-w-6xl mx-auto py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">پلن مناسب خود را انتخاب کنید</h1>
                <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">با پلن‌های رتبه‌ساز پرو، هوشمندانه درس بخوانید و پیشرفت کنید.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                {plans.map(plan => (
                    <div key={plan.name} className={`p-8 bg-white dark:bg-slate-800 rounded-2xl border ${plan.isFeatured ? 'border-sky-500 shadow-2xl scale-105' : 'border-slate-200 dark:border-slate-700 shadow-lg'}`}>
                        {plan.isFeatured && <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-sky-500 text-white text-xs font-bold px-3 py-1 rounded-full">محبوب‌ترین</span>}
                        <h2 className="text-2xl font-bold text-center">{plan.name}</h2>
                        <div className="mt-4 text-center">
                            <span className="text-4xl font-extrabold">{plan.price}</span>
                            <span className="text-base font-medium text-slate-500 dark:text-slate-400">{plan.priceDescription}</span>
                        </div>
                        <ul className="mt-8 space-y-4">
                            {plan.features.map((feature, index) => (
                                <li key={index} className="flex items-start">
                                    <ShieldCheckIcon className="w-5 h-5 text-green-500 flex-shrink-0 ml-2 mt-0.5" />
                                    <span className="text-sm text-slate-600 dark:text-slate-300">{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <button 
                            onClick={() => onSelectPlan(plan)}
                            className={`w-full mt-10 py-3 px-6 font-bold rounded-lg transition-colors ${plan.isFeatured ? 'bg-sky-600 text-white hover:bg-sky-700' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600'}`}
                        >
                            انتخاب پلن
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PricingPage;