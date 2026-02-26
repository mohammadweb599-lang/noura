import React from 'react';
import { UsersIcon, ActivityIcon, BrainCircuitIcon } from './icons';

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; change?: string; changeType?: 'increase' | 'decrease' }> = ({ title, value, icon, change, changeType }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
                <p className="text-3xl font-bold text-slate-800 dark:text-slate-100">{value}</p>
            </div>
            <div className="w-12 h-12 flex items-center justify-center bg-sky-100 dark:bg-sky-900/50 rounded-full">
                {icon}
            </div>
        </div>
        {change && (
            <p className={`mt-2 text-xs ${changeType === 'increase' ? 'text-green-500' : 'text-red-500'}`}>
                {change} نسبت به ماه گذشته
            </p>
        )}
    </div>
);

const AdminDashboard: React.FC = () => {
  // Mock data for demonstration
  const mockUsers = [
    { name: 'علی احمدی', email: 'ali@example.com', date: '۲ ساعت پیش' },
    { name: 'زهرا محمدی', email: 'zahra@example.com', date: 'دیروز' },
    { name: 'رضا قاسمی', email: 'reza@example.com', date: '۳ روز پیش' },
  ];
  
  const mockActivities = [
      { user: 'علی احمدی', action: 'یک آزمون جدید ساخت.', time: '۱ ساعت پیش' },
      { user: 'مدیر سیستم', action: 'وارد پنل شد.', time: '۲ ساعت پیش' },
      { user: 'زهرا محمدی', action: 'اشتراک پرو خرید.', time: '۵ ساعت پیش' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">داشبورد ادمین</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">نمای کلی از وضعیت پلتفرم رتبه‌ساز پرو</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="کل کاربران" value="۱۲,۵۴۰" icon={<UsersIcon className="w-6 h-6 text-sky-500" />} change="+۱۲٪" changeType="increase" />
        <StatCard title="آزمون‌های ساخته‌شده" value="۴۵,۱۲۳" icon={<BrainCircuitIcon className="w-6 h-6 text-sky-500" />} change="+۸٪" changeType="increase" />
        <StatCard title="کاربران فعال امروز" value="۱,۰۲۴" icon={<ActivityIcon className="w-6 h-6 text-sky-500" />} change="-۲٪" changeType="decrease" />
      </div>

      {/* Recent Users and Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <h2 className="font-bold text-lg mb-4">کاربران جدید</h2>
            <ul className="divide-y divide-slate-200 dark:divide-slate-700">
                {mockUsers.map(user => (
                    <li key={user.email} className="py-3 flex items-center justify-between">
                        <div>
                            <p className="font-medium text-slate-800 dark:text-slate-100">{user.name}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
                        </div>
                        <span className="text-xs text-slate-400 dark:text-slate-500">{user.date}</span>
                    </li>
                ))}
            </ul>
        </div>
         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <h2 className="font-bold text-lg mb-4">فعالیت‌های اخیر</h2>
             <ul className="space-y-4">
                 {mockActivities.map((activity, index) => (
                    <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-sky-500 rounded-full mt-2 ml-3 flex-shrink-0"></div>
                        <div>
                           <p className="text-sm"><span className="font-bold">{activity.user}</span> {activity.action}</p>
                           <p className="text-xs text-slate-400 dark:text-slate-500">{activity.time}</p>
                        </div>
                    </li>
                 ))}
             </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;