import React, { useState } from 'react';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import OtpPage from './components/OtpPage';
import ExamGenerator from './components/ExamGenerator';
import ExamView from './components/ExamView';
import ExamResults from './components/ExamResults';
import DashboardView from './components/DashboardView';
import AdminDashboard from './components/AdminDashboard';
import PricingPage from './components/PricingPage';
import ConfirmationModal from './components/ConfirmationModal';
import ExamHistoryPage from './components/ExamHistoryPage';
import { analyzeExam } from './services/geminiService';
import { User, UserRole, Exam, ExamResult, AnalysisResult, PricingPlan, HistoricExam } from './types';

// Mock Users
const mockStudent: User = {
  id: '1',
  name: 'سارا رضایی',
  role: UserRole.STUDENT,
  avatarUrl: 'https://i.pravatar.cc/100?u=sararezai',
  plan: 'pro', // Set to pro for testing features
};

const mockAdmin: User = {
    id: 'admin-01',
    name: 'مدیر سیستم',
    role: UserRole.ADMIN,
    avatarUrl: 'https://i.pravatar.cc/100?u=admin',
    plan: 'basic',
}

type View = 'landing' | 'auth' | 'otp' | 'generator' | 'exam' | 'results' | 'dashboard' | 'pricing' | 'admin' | 'review' | 'history';

const App: React.FC = () => {
  const [theme, toggleTheme] = useTheme();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<View>('landing');
  
  const [generatedExam, setGeneratedExam] = useState<Exam | null>(null);
  const [examResult, setExamResult] = useState<ExamResult | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [examHistory, setExamHistory] = useState<HistoricExam[]>([]);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);

  const handleLogin = (role: UserRole) => {
    // Admin logs in directly, Student goes to OTP page
    if (role === UserRole.ADMIN) {
        setIsAuthenticated(true);
        setCurrentUser(mockAdmin);
        setCurrentView('admin');
    } else {
        // Prepare for OTP verification
        setCurrentView('otp');
    }
  };
  
  const handleQuickLogin = () => {
    setIsAuthenticated(true);
    setCurrentUser(mockStudent);
    setCurrentView('generator');
  };

  const handleOtpVerified = () => {
    setIsAuthenticated(true);
    setCurrentUser(mockStudent);
    setCurrentView('generator');
  }

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    handleRestart();
    setCurrentView('landing');
  };

  const handleExamGenerated = (exam: Exam) => {
    setGeneratedExam(exam);
    setCurrentView('exam');
  };

  const handleExamFinished = (result: ExamResult) => {
    if (generatedExam) {
      const newHistoryEntry: HistoricExam = {
        exam: generatedExam,
        result,
        completedAt: new Date().toISOString(),
      };
      setExamHistory(prev => [newHistoryEntry, ...prev]);
    }
    setExamResult(result);
    setCurrentView('results');
  }

  const handleShowDashboard = async () => {
    if (!generatedExam || !examResult) return;
    setIsAnalyzing(true);
    setAnalysisError(null);
    try {
      const analysis = await analyzeExam(generatedExam, examResult);
      setAnalysisResult(analysis);
      
      setExamHistory(prev => {
        const newHistory = [...prev];
        const latestEntry = newHistory.find(h => h.exam.id === generatedExam.id);
        if (latestEntry) {
          latestEntry.analysis = analysis;
        }
        return newHistory;
      });
      
      setCurrentView('dashboard');
    } catch(err: any) {
        setAnalysisError(err.message || 'خطا در تحلیل آزمون. لطفا دوباره تلاش کنید.');
    } finally {
        setIsAnalyzing(false);
    }
  }

  const handleReviewExam = () => {
    setCurrentView('review');
  }

  const handleRestart = () => {
    setGeneratedExam(null);
    setExamResult(null);
    setAnalysisResult(null);
    setAnalysisError(null);
    setCurrentView(currentUser?.role === UserRole.ADMIN ? 'admin' : 'generator');
  }

  const handleSelectPlan = (plan: PricingPlan) => {
    setSelectedPlan(plan);
  }

  const handleConfirmPurchase = () => {
    if (currentUser && selectedPlan) {
        // Simulate updating user plan
        setCurrentUser({ ...currentUser, plan: selectedPlan.name.toLowerCase() as 'basic' | 'pro' | 'family' });
    }
    setSelectedPlan(null);
    alert('خرید شما با موفقیت شبیه‌سازی شد! اشتراک شما ارتقا یافت.');
  }
  
  const handleViewHistoricReview = (historicExam: HistoricExam) => {
    setGeneratedExam(historicExam.exam);
    setExamResult(historicExam.result);
    setCurrentView('review');
  };

  const handleViewHistoricDashboard = async (historicExam: HistoricExam) => {
    if (historicExam.analysis) {
      setGeneratedExam(historicExam.exam);
      setExamResult(historicExam.result);
      setAnalysisResult(historicExam.analysis);
      setCurrentView('dashboard');
      return;
    }
    
    setIsAnalyzing(true);
    try {
      const analysis = await analyzeExam(historicExam.exam, historicExam.result);
      setExamHistory(prev => prev.map(h => 
          h.exam.id === historicExam.exam.id ? { ...h, analysis } : h
      ));
      setGeneratedExam(historicExam.exam);
      setExamResult(historicExam.result);
      setAnalysisResult(analysis);
      setCurrentView('dashboard');
    } catch (err: any) {
      alert((err as Error).message || 'خطا در تحلیل آزمون.');
    } finally {
      setIsAnalyzing(false);
    }
  };


  const renderContent = () => {
    if (!isAuthenticated) {
        switch(currentView) {
            case 'auth':
                return <AuthPage onLogin={handleLogin} onQuickLogin={handleQuickLogin} onNavigate={setCurrentView} />;
            case 'otp':
                return <OtpPage onVerify={handleOtpVerified} onBack={() => setCurrentView('auth')} />;
            case 'pricing':
                return <PricingPage onSelectPlan={handleSelectPlan} />;
            case 'landing':
            default:
                return <LandingPage onNavigate={setCurrentView} />;
        }
    }
    
    switch (currentView) {
        case 'generator':
            return <ExamGenerator onExamGenerated={handleExamGenerated} />;
        case 'exam':
            return generatedExam && <ExamView exam={generatedExam} onFinish={handleExamFinished} />;
        case 'review':
             return generatedExam && examResult && <ExamView exam={generatedExam} onFinish={() => currentView === 'review' ? setCurrentView('results') : {}} isReviewMode={true} userAnswersReview={examResult.userAnswers} />;
        case 'results':
            return generatedExam && examResult && (
                <ExamResults 
                    exam={generatedExam} 
                    result={examResult} 
                    onRestart={handleRestart} 
                    onShowDashboard={handleShowDashboard}
                    onReview={handleReviewExam}
                    isAnalyzing={isAnalyzing}
                    error={analysisError}
                />
            );
        case 'dashboard':
            return analysisResult && currentUser && examResult && generatedExam && (
                <DashboardView 
                    analysis={analysisResult} 
                    user={currentUser}
                    result={examResult}
                    exam={generatedExam}
                    onRestart={handleRestart}
                />
            );
        case 'admin':
            return <AdminDashboard />;
        case 'pricing':
            return <PricingPage onSelectPlan={handleSelectPlan} />;
        case 'history':
             return <ExamHistoryPage 
                        history={examHistory} 
                        onReview={handleViewHistoricReview} 
                        onShowDashboard={handleViewHistoricDashboard}
                        onNavigate={setCurrentView}
                        isAnalyzing={isAnalyzing}
                    />;
        default:
             // If authenticated user is on a public page or unknown view, render their default dashboard
             return currentUser?.role === UserRole.ADMIN 
                ? <AdminDashboard /> 
                : <ExamGenerator onExamGenerated={handleExamGenerated} />;
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition-colors duration-300 flex flex-col">
      <Navbar 
        user={currentUser} 
        theme={theme} 
        toggleTheme={toggleTheme}
        onLogout={handleLogout}
        onNavigate={setCurrentView}
        isAuthenticated={isAuthenticated}
      />
      <main className="container mx-auto p-4 md:p-8 flex-grow">
        {renderContent()}
      </main>
      {selectedPlan && (
        <ConfirmationModal 
            plan={selectedPlan}
            onConfirm={handleConfirmPurchase}
            onCancel={() => setSelectedPlan(null)}
        />
      )}
      <Footer />
    </div>
  );
};

export default App;
