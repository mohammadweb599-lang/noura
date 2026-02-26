import React from 'react';
import { Exam, ExamResult } from '../types';
import { EyeIcon } from './icons';

interface ExamResultsProps {
  exam: Exam;
  result: ExamResult;
  onRestart: () => void;
  onShowDashboard: () => void;
  onReview: () => void;
  isAnalyzing: boolean;
  error: string | null;
}

const ExamResults: React.FC<ExamResultsProps> = ({ exam, result, onRestart, onShowDashboard, onReview, isAnalyzing, error }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
      <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700">
        <h1 className="text-3xl font-bold text-center mb-2 text-sky-600 dark:text-sky-400">نتیجه آزمون</h1>
        <p className="text-center text-xs text-slate-400 mb-6">(نمره بر اساس سیستم نمره منفی کنکور محاسبه شده است)</p>
        
        <div className="flex justify-around items-center text-center my-8 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">درصد کسب شده</p>
            <p className="font-bold text-5xl text-slate-800 dark:text-slate-100">{result.score.toFixed(1)}<span className="text-2xl">%</span></p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center my-8">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">صحیح</p>
              <p className="font-bold text-3xl text-green-500">{result.correctAnswers}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">غلط</p>
              <p className="font-bold text-3xl text-red-500">{result.incorrectAnswers}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">نزده</p>
              <p className="font-bold text-3xl text-slate-500">{result.unansweredAnswers}</p>
            </div>
        </div>
        
        <div className="space-y-4">
            <button
              onClick={onShowDashboard}
              disabled={isAnalyzing}
              className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-sky-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-colors duration-200"
            >
              {isAnalyzing ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>در حال تحلیل هوشمند...</span>
                </>
              ) : (
                'مشاهده داشبورد تحلیل'
              )}
            </button>

            <button
              onClick={onReview}
              className="w-full bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-colors duration-200"
            >
              <EyeIcon className="w-5 h-5 ml-2" />
              مرور سوالات آزمون
            </button>

            <button
              onClick={onRestart}
              className="w-full border-2 border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700/50 text-slate-700 dark:text-slate-200 font-bold py-2.5 px-4 rounded-lg transition-colors duration-200"
            >
              ساخت آزمون جدید
            </button>
        </div>
         {error && <p className="text-red-500 text-sm text-center mt-4">{error}</p>}
      </div>
    </div>
  );
};

export default ExamResults;