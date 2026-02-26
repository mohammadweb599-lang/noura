import React, { useState, useEffect, useRef } from 'react';
import { Exam, ExamResult } from '../types';
import { ClockIcon } from './icons';

interface ExamViewProps {
  exam: Exam;
  onFinish: (result: ExamResult) => void;
  isReviewMode?: boolean;
  userAnswersReview?: (number | null)[];
}

const ExamView: React.FC<ExamViewProps> = ({ exam, onFinish, isReviewMode = false, userAnswersReview }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>(
    isReviewMode && userAnswersReview ? userAnswersReview : Array(exam.questions.length).fill(null)
  );
  const [showExplanation, setShowExplanation] = useState(isReviewMode);
  
  const [timeLeft, setTimeLeft] = useState<number | null>(exam.durationMinutes && !isReviewMode ? exam.durationMinutes * 60 : null);
  const timerRef = useRef<number | null>(null);

  const handleFinishExam = () => {
    if (isReviewMode) {
      onFinish({} as ExamResult); // Or navigate back
      return;
    }
    if (timerRef.current) clearInterval(timerRef.current);
    
    let correctAnswers = 0;
    exam.questions.forEach((q, index) => {
      if (userAnswers[index] === q.correctAnswerIndex) {
        correctAnswers++;
      }
    });

    const totalQuestions = exam.questions.length;
    const unansweredAnswers = userAnswers.filter(a => a === null).length;
    const incorrectAnswers = totalQuestions - correctAnswers - unansweredAnswers;

    // Standard Konkur scoring: (correct * 3 - incorrect) / (total * 3)
    const rawScore = (correctAnswers * 3) - incorrectAnswers;
    const maxRawScore = totalQuestions * 3;
    const finalScore = maxRawScore > 0 ? Math.max(0, (rawScore / maxRawScore) * 100) : 0;

    const result: ExamResult = {
      score: finalScore,
      totalQuestions: totalQuestions,
      correctAnswers: correctAnswers,
      incorrectAnswers: incorrectAnswers,
      unansweredAnswers: unansweredAnswers,
      userAnswers: userAnswers,
    };
    onFinish(result);
  };
  
  useEffect(() => {
    if (timeLeft === null || isReviewMode) return;

    if (timeLeft <= 0) {
      handleFinishExam();
      return;
    }

    timerRef.current = window.setInterval(() => {
      setTimeLeft(prevTime => (prevTime ? prevTime - 1 : 0));
    }, 1000);

    return () => {
      if(timerRef.current) clearInterval(timerRef.current);
    };
  }, [timeLeft, isReviewMode]);


  const currentQuestion = exam.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / exam.questions.length) * 100;

  const handleAnswerSelect = (optionIndex: number) => {
    if (isReviewMode) return; // In review mode, you can't change answers but should see explanation
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = optionIndex;
    setUserAnswers(newAnswers);
  };
  
  const goToNext = () => {
    if (currentQuestionIndex < exam.questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  }

  const goToPrevious = () => {
      if (currentQuestionIndex > 0) {
          setCurrentQuestionIndex(currentQuestionIndex - 1);
      }
  }

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isLastQuestion = currentQuestionIndex === exam.questions.length - 1;
  
  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
          <div className="bg-sky-600 h-2.5 rounded-full" style={{ width: `${progress}%`, transition: 'width 0.5s ease-in-out' }}></div>
      </div>
      <div className="p-4 md:p-8">
        <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
          <h2 className="text-xl md:text-2xl font-bold text-sky-600 dark:text-sky-400">{isReviewMode ? `مرور آزمون: ${exam.title}`: exam.title}</h2>
          <div className="flex items-center gap-4">
             {timeLeft !== null && (
                <div className={`text-lg font-bold flex items-center p-2 rounded-lg ${timeLeft < 60 ? 'text-red-500 bg-red-100 dark:bg-red-900/50' : ''}`}>
                    <ClockIcon className="w-5 h-5 ml-2" />
                    <span>{formatTime(timeLeft)}</span>
                </div>
            )}
            <div className="text-lg font-semibold bg-slate-100 dark:bg-slate-700 px-4 py-2 rounded-full">
                سوال {currentQuestionIndex + 1} از {exam.questions.length}
            </div>
          </div>
        </div>
        
        <div className="mb-6">
          <p className="text-xl leading-relaxed text-slate-800 dark:text-slate-200">
            {currentQuestion.question}
          </p>
        </div>

        <div className="space-y-3 mb-6">
          {currentQuestion.options.map((option, index) => {
            const isSelected = userAnswers[currentQuestionIndex] === index;
            const isCorrect = currentQuestion.correctAnswerIndex === index;
            let buttonClass = "w-full text-right p-4 rounded-lg border-2 transition-all duration-200 ";
            
            if(isReviewMode) {
               if (isCorrect) {
                   buttonClass += "bg-green-100 dark:bg-green-900/30 border-green-500 text-green-800 dark:text-green-300";
               } else if (isSelected && !isCorrect) {
                   buttonClass += "bg-red-100 dark:bg-red-900/30 border-red-500 text-red-800 dark:text-red-300";
               } else {
                   buttonClass += "bg-slate-100 dark:bg-slate-700/50 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300";
               }
            } else {
                if(isSelected) {
                    buttonClass += "bg-sky-100 dark:bg-sky-900/50 border-sky-500";
                } else {
                    buttonClass += "bg-slate-100 dark:bg-slate-700 border-transparent hover:border-sky-500 hover:bg-sky-50 dark:hover:bg-slate-600";
                }
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={isReviewMode}
                className={buttonClass}
              >
                {option}
              </button>
            )
          })}
        </div>

        {isReviewMode && currentQuestion.explanation && (
            <div className="p-4 mb-6 bg-sky-50 dark:bg-sky-900/50 border-r-4 border-sky-500 rounded-lg">
                <h4 className="font-bold mb-1">توضیح:</h4>
                <p className="text-sm">{currentQuestion.explanation}</p>
            </div>
        )}

        <div className="flex justify-between items-center mt-8">
            {isReviewMode ? (
                 <button onClick={goToPrevious} disabled={currentQuestionIndex === 0} className="px-8 py-3 bg-slate-500 text-white font-bold rounded-lg hover:bg-slate-600 disabled:opacity-50">سوال قبلی</button>
            ) : (
                <button
                    onClick={handleFinishExam}
                    className="px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors"
                    >
                    پایان آزمون
                </button>
            )}
          
          <div className="flex gap-2">
            {!isReviewMode ? (
              !isLastQuestion ? (
                <button
                  onClick={goToNext}
                  className="px-8 py-3 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-700 transition-colors"
                >
                  سوال بعدی
                </button>
              ) : (
                <button
                  onClick={handleFinishExam}
                  className="px-8 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors"
                >
                  ثبت نهایی پاسخ‌ها
                </button>
              )
            ) : (
                isLastQuestion ? (
                     <button
                        onClick={() => onFinish({} as ExamResult)}
                        className="px-6 py-3 bg-slate-600 text-white font-bold rounded-lg hover:bg-slate-700 transition-colors"
                    >
                        بازگشت به نتایج
                    </button>
                ) : (
                     <button onClick={goToNext} disabled={isLastQuestion} className="px-8 py-3 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-700 disabled:opacity-50">سوال بعدی</button>
                )
            )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default ExamView;