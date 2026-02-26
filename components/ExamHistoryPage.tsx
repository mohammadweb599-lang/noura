import React, { useState } from 'react';
import { HistoricExam } from '../types';
import { EyeIcon, BrainCircuitIcon, HistoryIcon } from './icons';

type View = 'landing' | 'generator' | 'exam' | 'results' | 'dashboard' | 'pricing' | 'admin' | 'history';

interface ExamHistoryPageProps {
  history: HistoricExam[];
  onReview: (historicExam: HistoricExam) => void;
  onShowDashboard: (historicExam: HistoricExam) => Promise<void>;
  onNavigate: (view: View) => void;
  isAnalyzing: boolean;
}

const ExamHistoryPage: React.FC<ExamHistoryPageProps> = ({ history, onReview, onShowDashboard, onNavigate, isAnalyzing }) => {
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);

  const handleDashboardClick = async (exam: HistoricExam) => {
    setAnalyzingId(exam.exam.id);
    await onShowDashboard(exam);
    setAnalyzingId(null);
  }

  if (history.length === 0) {
    return (
        <div className="text-center max-w-lg mx-auto mt-16">
            <HistoryIcon className="w-20 h-20 mx-auto text-slate-400 dark:text-slate-500" />
            <h2 className="mt-6 text-2xl font-bold text-slate-800 dark:text-white">هنوز آزمونی ثبت نشده است</h2>
            <p className="mt-2 text-slate-500 dark:text-slate-400">
                با ساخت اولین آزمون خود، می‌توانید سوابق و روند پیشرفتتان را اینجا مشاهده کنید.
            </p>
            <button
                onClick={() => onNavigate('generator')}
                className="mt-8 px-6 py-3 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-700 transition-colors"
            >
                ساخت آزمون جدید
            </button>
        </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-slate-800 dark:text-white">سوابق آزمون‌ها</h1>
        <p className="mt-2 text-lg text-slate-500 dark:text-slate-400">
          آزمون‌های گذشته خود را مرور و تحلیل کنید.
        </p>
      </div>
      <div className="space-y-4">
        {history.map(item => (
          <div key={item.exam.id} className="p-5 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex-grow text-center md:text-right">
              <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">{item.exam.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                تاریخ: {new Date(item.completedAt).toLocaleDateString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              <div className="flex justify-center md:justify-start gap-4 mt-2 text-xs">
                <span className="font-semibold">درصد: <span className="font-bold text-sky-500">{item.result.score.toFixed(1)}%</span></span>
                <span className="font-semibold">صحیح: <span className="font-bold text-green-500">{item.result.correctAnswers}</span></span>
                <span className="font-semibold">غلط: <span className="font-bold text-red-500">{item.result.incorrectAnswers}</span></span>
              </div>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button
                onClick={() => onReview(item)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-semibold text-sm rounded-lg flex items-center gap-2 transition-colors"
              >
                <EyeIcon className="w-4 h-4" />
                مرور
              </button>
              <button
                onClick={() => handleDashboardClick(item)}
                disabled={isAnalyzing}
                className="px-4 py-2 bg-sky-600 hover:bg-sky-700 disabled:bg-sky-800 text-white font-semibold text-sm rounded-lg flex items-center gap-2 transition-colors"
              >
                {analyzingId === item.exam.id ? (
                   <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                   </svg>
                ) : <BrainCircuitIcon className="w-4 h-4" />}
                تحلیل
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExamHistoryPage;
