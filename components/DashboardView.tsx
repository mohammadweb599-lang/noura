import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';
import { AnalysisResult, User, ExamResult, Exam } from '../types';
import { BrainCircuitIcon, TargetIcon, TrendingUpIcon } from './icons';

interface DashboardViewProps {
  analysis: AnalysisResult;
  user: User;
  result: ExamResult;
  exam: Exam;
  onRestart: () => void;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-2 bg-slate-700 text-white rounded-md border border-slate-600">
        <p className="font-bold">{label}</p>
        <p className="text-sm">{`درصد پاسخگویی: ${payload[0].value.toFixed(1)}%`}</p>
        <p className="text-xs">{`درست: ${payload[0].payload.correct} از ${payload[0].payload.total}`}</p>
      </div>
    );
  }
  return null;
};

const DashboardView: React.FC<DashboardViewProps> = ({ analysis, user, result, exam, onRestart }) => {
    const barChartData = analysis.topicPerformance;
    
    const pieChartData = [
        { name: 'صحیح', value: result.correctAnswers, fill: '#22c55e' },
        { name: 'غلط', value: result.incorrectAnswers, fill: '#ef4444' },
        { name: 'نزده', value: result.unansweredAnswers, fill: '#64748b' },
    ];


  return (
    <div className="max-w-7xl mx-auto space-y-6">
        <div className="text-center">
            <h1 className="text-4xl font-extrabold text-slate-800 dark:text-white">داشبورد تحلیل عملکرد</h1>
            <p className="mt-2 text-lg text-slate-500 dark:text-slate-400">
                تحلیل آزمون <span className="font-bold text-sky-500">"{exam.title}"</span> برای {user.name}
            </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column: AI Analysis & Charts */}
            <div className="lg:col-span-1 space-y-6">
                 <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-bold text-center text-slate-700 dark:text-slate-200 mb-4">پیش‌بینی رتبه کنکور</h3>
                    <div className="space-y-3">
                        <div className="flex justify-between items-baseline p-3 bg-sky-50 dark:bg-sky-900/50 rounded-lg">
                            <span className="font-semibold text-slate-600 dark:text-slate-300">رتبه کشوری:</span>
                            <span className="font-extrabold text-2xl text-sky-600 dark:text-sky-400">{analysis.predictedRank.national.toLocaleString('fa-IR')}</span>
                        </div>
                        <div className="flex justify-between items-baseline p-2">
                            <span className="text-sm text-slate-500 dark:text-slate-400">سهمیه منطقه ۱:</span>
                            <span className="font-bold text-lg text-slate-700 dark:text-slate-200">{analysis.predictedRank.region1.toLocaleString('fa-IR')}</span>
                        </div>
                        <div className="flex justify-between items-baseline p-2">
                            <span className="text-sm text-slate-500 dark:text-slate-400">سهمیه منطقه ۲:</span>
                            <span className="font-bold text-lg text-slate-700 dark:text-slate-200">{analysis.predictedRank.region2.toLocaleString('fa-IR')}</span>
                        </div>
                        <div className="flex justify-between items-baseline p-2">
                            <span className="text-sm text-slate-500 dark:text-slate-400">سهمیه منطقه ۳:</span>
                            <span className="font-bold text-lg text-slate-700 dark:text-slate-200">{analysis.predictedRank.region3.toLocaleString('fa-IR')}</span>
                        </div>
                    </div>
                    <p className="text-xs text-center text-slate-400 dark:text-slate-500 mt-4">این رتبه بر اساس عملکرد شما در این آزمون تخمین زده شده است.</p>
                </div>
                <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 text-center">
                    <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200 mb-2">وضعیت پاسخ‌ها</h3>
                     <div style={{ width: '100%', height: 200 }}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie data={pieChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} label={(entry) => entry.value}>
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Middle Column: Chart and Recommendations */}
            <div className="lg:col-span-2 space-y-6">
                <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <h3 className="text-xl font-bold mb-4 flex items-center"><TrendingUpIcon className="w-6 h-6 ml-2 text-sky-500" /> عملکرد در مباحث</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={barChartData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
                                <XAxis type="number" domain={[0, 100]} tick={{ fill: 'rgb(100 116 139)', fontSize: 12 }} />
                                <YAxis dataKey="topic" type="category" orientation="right" width={160} tick={{ fill: 'rgb(100 116 139)', fontSize: 12, textAnchor: 'start', dx: 5 }} tickLine={false} axisLine={false} />
                                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(14, 165, 233, 0.1)' }} />
                                <Bar dataKey="percentage" name="درصد پاسخگویی" background={{ fill: 'rgba(128, 128, 128, 0.1)' }}>
                                    {barChartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.percentage < 50 ? '#ef4444' : (entry.percentage < 80 ? '#f59e0b' : '#22c55e')} />
                                    ))}
                                 </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                 <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <h3 className="text-xl font-bold mb-4 flex items-center"><BrainCircuitIcon className="w-6 h-6 ml-2 text-sky-500" /> تحلیل هوش مصنوعی</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h4 className="font-semibold text-green-500">نقاط قوت</h4>
                            <ul className="list-disc list-inside text-sm space-y-1 mt-1">
                                {analysis.strengths.map((s, i) => <li key={i}>{s}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-red-500">نقاط ضعف</h4>
                            <ul className="list-disc list-inside text-sm space-y-1 mt-1">
                                {analysis.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
                            </ul>
                        </div>
                    </div>
                </div>
                 <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <h3 className="text-xl font-bold mb-4 flex items-center"><TargetIcon className="w-6 h-6 ml-2 text-sky-500" /> توصیه‌ها برای پیشرفت</h3>
                    <ul className="list-decimal list-inside space-y-2">
                        {analysis.recommendations.map((r, i) => <li key={i}>{r}</li>)}
                    </ul>
                </div>
            </div>
        </div>
        <div className="text-center pt-4">
            <button
                onClick={onRestart}
                className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
            >
                ساخت یک آزمون جدید
            </button>
        </div>
    </div>
  );
};

export default DashboardView;