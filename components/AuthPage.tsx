import React, { useState } from 'react';
import { UserRole } from '../types';
import { LogInIcon, UserPlusIcon } from './icons';

type View = 'landing' | 'pricing' | 'auth';

interface AuthPageProps {
  onLogin: (role: UserRole) => void;
  onQuickLogin: () => void;
  onNavigate: (view: View) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin, onQuickLogin, onNavigate }) => {
  const [isLoginView, setIsLoginView] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd handle form data. Here we pass the student role to the handler.
    onLogin(UserRole.STUDENT);
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh] py-12">
      <div className="relative flex flex-col md:flex-row w-full max-w-4xl mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
        
        {/* Form Section */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-2">
            {isLoginView ? 'خوش آمدید' : 'ایجاد حساب کاربری'}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            {isLoginView ? 'برای ادامه وارد حساب کاربری خود شوید.' : 'برای شروع ماجراجویی خود ثبت نام کنید.'}
          </p>
          
          <button 
              onClick={onQuickLogin}
              className="w-full mb-6 flex justify-center bg-green-600 text-white p-3 rounded-full tracking-wide font-semibold shadow-lg cursor-pointer transition ease-in duration-300 hover:bg-green-700"
            >
             ورود سریع دانش‌آموز (برای تست)
            </button>
            <div className="flex items-center text-center my-4">
                <hr className="flex-grow border-t border-slate-300 dark:border-slate-600" />
                <span className="px-4 text-xs text-slate-400">یا</span>
                <hr className="flex-grow border-t border-slate-300 dark:border-slate-600" />
            </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLoginView && (
              <div>
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 tracking-wide">نام کامل</label>
                <input className="w-full text-base py-2 border-b border-gray-300 dark:border-gray-600 focus:outline-none focus:border-sky-500 bg-transparent" type="text" placeholder="مثال: سارا رضایی" required />
              </div>
            )}
            <div>
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300 tracking-wide">ایمیل</label>
              <input className="w-full text-base py-2 border-b border-gray-300 dark:border-gray-600 focus:outline-none focus:border-sky-500 bg-transparent" type="email" placeholder="example@email.com" required />
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300 tracking-wide">رمز عبور</label>
              <input className="w-full text-base py-2 border-b border-gray-300 dark:border-gray-600 focus:outline-none focus:border-sky-500 bg-transparent" type="password" placeholder="********" required />
            </div>
            
            {isLoginView && (
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <input id="remember_me" name="remember_me" type="checkbox" className="h-4 w-4 accent-sky-600 focus:ring-sky-500 border-gray-300 rounded" />
                        <label htmlFor="remember_me" className="mr-2 block text-sm text-gray-900 dark:text-gray-300">مرا به خاطر بسپار</label>
                    </div>
                    <div className="text-sm">
                        <button type="button" className="font-medium text-sky-600 hover:text-sky-500">فراموشی رمز عبور؟</button>
                    </div>
                </div>
            )}

            <div>
              <button type="submit" className="w-full flex justify-center bg-sky-600 text-gray-100 p-3 rounded-full tracking-wide font-semibold shadow-lg cursor-pointer transition ease-in duration-300 hover:bg-sky-700">
                {isLoginView ? 'ورود به حساب' : 'ثبت نام'}
              </button>
            </div>
          </form>

          <p className="mt-8 text-sm text-center text-slate-500 dark:text-slate-400">
            {isLoginView ? 'حساب کاربری ندارید؟' : 'قبلا ثبت نام کرده‌اید؟'}
            <button onClick={() => setIsLoginView(!isLoginView)} className="text-sky-600 hover:text-sky-500 font-semibold mr-2">
              {isLoginView ? 'ثبت نام کنید' : 'وارد شوید'}
            </button>
          </p>
           <p className="mt-4 text-xs text-center text-slate-400">
             ورود به عنوان 
             <button onClick={() => onLogin(UserRole.ADMIN)} className="text-slate-400 hover:text-sky-500 font-semibold mr-1">
               ادمین
             </button>
           </p>

        </div>

         {/* Info Section */}
         <div className="hidden md:flex w-1/2 bg-sky-600 items-center justify-center p-12">
            <div className="text-center text-white">
                <h1 className="text-4xl font-bold mb-4">رتبه‌ساز پرو</h1>
                <p className="text-lg leading-relaxed">
                   پلتفرم هوشمند یادگیری تطبیقی. آزمون بسازید، تحلیل کنید و برای موفقیت آماده شوید.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                    <LogInIcon className="w-8 h-8 opacity-70" />
                    <UserPlusIcon className="w-8 h-8 opacity-70" />
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
