import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 mt-12">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider uppercase">محصول</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">ویژگی‌ها</a></li>
              <li><a href="#" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">قیمت‌گذاری</a></li>
              <li><a href="#" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">سوالات متداول</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider uppercase">شرکت</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">درباره ما</a></li>
              <li><a href="#" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">تماس با ما</a></li>
              <li><a href="#" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">همکاری با ما</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider uppercase">حقوقی</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">قوانین و مقررات</a></li>
              <li><a href="#" className="text-base text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">حریم خصوصی</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-200 dark:border-slate-700 pt-8 flex items-center justify-between">
          <p className="text-base text-slate-400">&copy; ۱۴۰۳ رتبه‌ساز پرو. تمام حقوق محفوظ است.</p>
          {/* Social media icons would go here */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
