export enum UserRole {
  STUDENT = 'student',
  PARENT = 'parent',
  TEACHER = 'teacher',
  ADMIN = 'admin',
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  plan: 'basic' | 'pro' | 'family';
}

export enum Difficulty {
  EASY = 'آسان',
  MEDIUM = 'متوسط',
  HARD = 'سخت',
  KONKUR = 'کنکوری',
}

export interface Question {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation?: string;
}

export interface Exam {
  id: string;
  title: string;
  questions: Question[];
  difficulty: Difficulty;
  sourceText: string;
  durationMinutes?: number;
}

export interface ExamResult {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unansweredAnswers: number;
  userAnswers: (number | null)[];
}

export interface TopicPerformance {
  topic: string;
  correct: number;
  total: number;
  percentage: number;
}

export interface AnalysisResult {
  strengths: string[];
  weaknesses: string[];
  topicPerformance: TopicPerformance[];
  recommendations: string[];
  predictedRank: {
    national: number;
    region1: number;
    region2: number;
    region3: number;
  };
}

export interface PricingPlan {
    name: string;
    price: string;
    priceDescription: string;
    features: string[];
    isFeatured: boolean;
}

export interface HistoricExam {
  exam: Exam;
  result: ExamResult;
  analysis?: AnalysisResult;
  completedAt: string; // ISO String
}
