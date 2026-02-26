import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { SunIcon, MoonIcon, MenuIcon, XIcon } from './icons';

type View = 'landing' | 'auth' | 'generator' | 'exam' | 'results' | 'dashboard' | 'pricing' | 'admin' | 'history';

interface NavbarProps {
  user: User | null;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  onLogout: () => void;
  onNavigate: (view: View) => void;
  isAuthenticated: boolean;
}

const NavLink: React.FC<{onClick: () => void, children: React.ReactNode}> = ({ onClick, children }) => (
    <button onClick={onClick} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 transition-colors">
        {children}
    </button>
);


const Navbar: React.FC<NavbarProps> = ({ user, theme, toggleTheme, onLogout, onNavigate, isAuthenticated }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isProUser = user?.plan === 'pro' || user?.plan === 'family';

  const renderNavLinks = () => {
    if (!isAuthenticated) {
        return (
             <div className="hidden md:flex items-center space-x-6 space-x-reverse">
                <NavLink onClick={() => onNavigate('landing')}>ویژگی‌ها</NavLink>
                <NavLink onClick={() => onNavigate('pricing')}>پلن‌ها و قیمت</NavLink>
             </div>
        )
    }
    return (
        <div className="hidden md:flex items-center space-x-6 space-x-reverse">
            {user?.role === UserRole.ADMIN ? (
                <NavLink onClick={() => onNavigate('admin')}>پنل ادمین</NavLink>
            ) : (
                <>
                 <NavLink onClick={() => onNavigate('generator')}>آزمون جدید</NavLink>
                 <NavLink onClick={() => onNavigate('history')}>سوابق آزمون‌ها</NavLink>
                 {!isProUser && <NavLink onClick={() => onNavigate('pricing')}>خرید اشتراک</NavLink>}
                </>
            )}
        </div>
    )
  }

  return (
    <>
    <header className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg sticky top-0 z-50 border-b border-slate-200 dark:border-slate-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4 space-x-reverse">
            <button onClick={() => onNavigate(isAuthenticated ? (user?.role === 'admin' ? 'admin' : 'generator') : 'landing')} className="text-2xl font-bold text-sky-600 dark:text-sky-400">
                رتبه‌ساز پرو
            </button>
            {renderNavLinks()}
          </div>

          <div className="flex items-center space-x-2 space-x-reverse">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
            </button>
            
            {isAuthenticated && user ? (
                 <div className="hidden md:flex items-center space-x-3 space-x-reverse">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{user.name}</span>
                      {isProUser && <span className="inline-block bg-sky-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">پرو</span>}
                    </div>
                    <img
                        className="h-9 w-9 rounded-full object-cover"
                        src={user.avatarUrl}
                        alt={user.name}
                    />
                    <button onClick={onLogout} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-red-500">خروج</button>
                 </div>
            ) : (
                <div className="hidden md:flex">
                    <button onClick={() => onNavigate('auth')} className="px-4 py-2 bg-sky-600 text-white text-sm font-bold rounded-lg hover:bg-sky-700 transition-colors">ورود / ثبت‌نام</button>
                </div>
            )}
            
            <div className="md:hidden">
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 rounded-md text-slate-500 dark:text-slate-400">
                    {isMobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
                </button>
            </div>
          </div>
        </div>
      </div>
    </header>
    {/* Mobile Menu */}
    {isMobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-4 space-y-2">
            {isAuthenticated && user ? (
                 <>
                    <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-700 pb-3 mb-3">
                      <img className="h-9 w-9 rounded-full object-cover" src={user.avatarUrl} alt={user.name} />
                      <div>
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{user.name}</span>
                        {isProUser && <span className="bg-sky-500 text-white text-xs font-bold mr-2 px-2 py-0.5 rounded-full">پرو</span>}
                      </div>
                    </div>
                    {user?.role === UserRole.ADMIN ? (
                        <NavLink onClick={() => {onNavigate('admin'); setIsMobileMenuOpen(false);}}>پنل ادمین</NavLink>
                    ) : (
                        <>
                        <NavLink onClick={() => {onNavigate('generator'); setIsMobileMenuOpen(false);}}>آزمون جدید</NavLink>
                        <NavLink onClick={() => {onNavigate('history'); setIsMobileMenuOpen(false);}}>سوابق آزمون‌ها</NavLink>
                        {!isProUser && <NavLink onClick={() => {onNavigate('pricing'); setIsMobileMenuOpen(false);}}>خرید اشتراک</NavLink>}
                        </>
                    )}
                     <button onClick={onLogout} className="w-full text-right text-sm font-medium text-red-500 pt-2 border-t border-slate-200 dark:border-slate-700 mt-2">خروج</button>
                 </>
            ) : (
                <>
                <NavLink onClick={() => {onNavigate('landing'); setIsMobileMenuOpen(false);}}>ویژگی‌ها</NavLink>
                <NavLink onClick={() => {onNavigate('pricing'); setIsMobileMenuOpen(false);}}>پلن‌ها و قیمت</NavLink>
                <button onClick={() => {onNavigate('auth'); setIsMobileMenuOpen(false);}} className="w-full mt-4 px-4 py-2 bg-sky-600 text-white text-sm font-bold rounded-lg hover:bg-sky-700 transition-colors">ورود / ثبت‌نام</button>
                </>
            )}
        </div>
    )}
    </>
  );
};

export default Navbar;