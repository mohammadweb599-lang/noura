import React, { useState } from 'react';
import { Difficulty, Exam, Question } from '../types';
import { generateQuestions } from '../services/geminiService';
import { UploadIcon, ClockIcon, PlusCircleIcon, TrashIcon } from './icons';

interface ExamGeneratorProps {
  onExamGenerated: (exam: Exam) => void;
}

type InputMode = 'text' | 'topic';

interface Subject {
    id: number;
    mode: InputMode;
    sourceText: string;
    topicDescription: string;
    questionCount: number;
    difficulty: Difficulty;
}

// Fisher-Yates shuffle algorithm
const shuffleArray = (array: any[]) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

const ExamGenerator: React.FC<ExamGeneratorProps> = ({ onExamGenerated }) => {
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: 1, mode: 'topic', sourceText: '', topicDescription: '', questionCount: 5, difficulty: Difficulty.MEDIUM }
  ]);
  const [isTimed, setIsTimed] = useState(false);
  const [duration, setDuration] = useState(20);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addSubject = () => {
    setSubjects([
        ...subjects,
        { id: Date.now(), mode: 'topic', sourceText: '', topicDescription: '', questionCount: 5, difficulty: Difficulty.MEDIUM }
    ]);
  };

  const removeSubject = (id: number) => {
    if (subjects.length > 1) {
        setSubjects(subjects.filter(s => s.id !== id));
    }
  };
  
  const updateSubject = (id: number, newValues: Partial<Subject>) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, ...newValues } : s));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    for (const subject of subjects) {
        if (subject.mode === 'text' && subject.sourceText.trim().length < 100) {
            setError(`مبحث ${subjects.indexOf(subject) + 1}: متن ورودی باید حداقل ۱۰۰ کاراکتر باشد.`);
            return;
        }
        if (subject.mode === 'topic' && subject.topicDescription.trim().length < 5) {
            setError(`مبحث ${subjects.indexOf(subject) + 1}: توضیح مبحث باید حداقل ۵ کاراکتر باشد.`);
            return;
        }
    }
    
    setIsLoading(true);
    try {
        const questionPromises = subjects.map(subject => 
            generateQuestions({
                sourceText: subject.mode === 'text' ? subject.sourceText : undefined,
                topicDescription: subject.mode === 'topic' ? subject.topicDescription : undefined,
                difficulty: subject.difficulty,
                questionCount: subject.questionCount,
            })
        );
      
        const questionSets = await Promise.all(questionPromises);
        const allQuestions = shuffleArray(questionSets.flat());

        if (allQuestions.length === 0) {
            throw new Error("هیچ سوالی تولید نشد. لطفا ورودی‌های خود را بررسی کنید.");
        }

        const newExam: Exam = {
            id: new Date().toISOString(),
            title: `آزمون ترکیبی`,
            questions: allQuestions,
            difficulty: Difficulty.MEDIUM, // Placeholder, could be an average
            sourceText: subjects.map(s => s.sourceText || s.topicDescription).join('\n---\n'),
            durationMinutes: isTimed ? duration : undefined,
        }
        onExamGenerated(newExam);

    } catch (err: any) {
      setError(err.message || 'یک خطای ناشناخته در هنگام ساخت آزمون رخ داد.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white">آزمون‌ساز پیشرفته</h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">مباحث مورد نظر خود را برای یک آزمون ترکیبی اضافه کنید.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-6">
            {subjects.map((subject, index) => (
                <div key={subject.id} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg relative">
                    {subjects.length > 1 && (
                         <button type="button" onClick={() => removeSubject(subject.id)} className="absolute -top-3 -left-3 bg-red-500 text-white rounded-full p-1 hover:bg-red-600">
                            <TrashIcon className="w-4 h-4" />
                        </button>
                    )}
                    <p className="font-bold mb-2">مبحث {index + 1}</p>
                    <div className="flex border-b border-slate-200 dark:border-slate-700 mb-4">
                        <button type="button" onClick={() => updateSubject(subject.id, { mode: 'text' })} className={`px-3 py-1.5 text-xs font-medium ${subject.mode === 'text' ? 'border-b-2 border-sky-500 text-sky-600 dark:text-sky-400' : 'text-slate-500'}`}>از متن</button>
                        <button type="button" onClick={() => updateSubject(subject.id, { mode: 'topic' })} className={`px-3 py-1.5 text-xs font-medium ${subject.mode === 'topic' ? 'border-b-2 border-sky-500 text-sky-600 dark:text-sky-400' : 'text-slate-500'}`}>از مبحث</button>
                    </div>
                    {subject.mode === 'text' ? (
                        <textarea rows={8} className="w-full p-2 bg-slate-50 dark:bg-slate-900 border rounded-md" placeholder="متن خود را اینجا کپی کنید..." value={subject.sourceText} onChange={(e) => updateSubject(subject.id, { sourceText: e.target.value })} />
                    ) : (
                        <input type="text" className="w-full p-2 bg-slate-50 dark:bg-slate-900 border rounded-md" placeholder="مثال: تابعیت در قانون مدنی" value={subject.topicDescription} onChange={(e) => updateSubject(subject.id, { topicDescription: e.target.value })} />
                    )}
                    <div className="grid grid-cols-2 gap-4 mt-4">
                        <div>
                            <label className="block text-xs font-medium mb-1">تعداد سوال: <span className="font-bold text-sky-500">{subject.questionCount}</span></label>
                            <input type="range" min="1" max="25" value={subject.questionCount} onChange={(e) => updateSubject(subject.id, { questionCount: e.target.valueAsNumber })} className="w-full h-2 accent-sky-600" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium mb-1">سطح دشواری</label>
                            <select value={subject.difficulty} onChange={(e) => updateSubject(subject.id, { difficulty: e.target.value as Difficulty })} className="w-full p-1.5 text-xs bg-slate-50 dark:bg-slate-900 border rounded-md">
                                {Object.values(Difficulty).map(level => <option key={level} value={level}>{level}</option>)}
                            </select>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        
        <button type="button" onClick={addSubject} className="w-full flex items-center justify-center p-2 border-2 border-dashed border-sky-500 text-sky-600 dark:text-sky-400 rounded-lg hover:bg-sky-50 dark:hover:bg-sky-900/50">
            <PlusCircleIcon className="w-5 h-5 ml-2" /> افزودن مبحث جدید
        </button>

        <div className="p-4 bg-slate-100 dark:bg-slate-900/50 rounded-lg">
            <div className="flex items-center justify-between">
                <label htmlFor="timed-exam-toggle" className="flex items-center cursor-pointer">
                    <ClockIcon className="w-5 h-5 ml-2 text-slate-500" />
                    <span className="font-semibold">آزمون زمان‌دار</span>
                </label>
                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                    <input type="checkbox" name="toggle" id="timed-exam-toggle" checked={isTimed} onChange={() => setIsTimed(!isTimed)} className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
                    <label htmlFor="timed-exam-toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 dark:bg-slate-700 cursor-pointer"></label>
                </div>
            </div>
             {isTimed && (
                <div className="mt-4">
                    <label htmlFor="duration-input" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                        مدت زمان آزمون (دقیقه): <span className="font-bold text-sky-500">{duration}</span>
                    </label>
                    <input id="duration-input" type="range" min="5" max="180" step="5" value={duration} onChange={(e) => setDuration(e.target.valueAsNumber)} className="w-full mt-2 accent-sky-600"/>
                </div>
            )}
        </div>
        <style>{`.toggle-checkbox:checked { right: 0; border-color: #0284c7; } .toggle-checkbox:checked + .toggle-label { background-color: #0284c7; }`}</style>
        
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-sky-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-colors duration-200"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>در حال تولید سوالات...</span>
            </>
          ) : (
            'ساخت آزمون'
          )}
        </button>
      </form>
    </div>
  );
};

export default ExamGenerator;