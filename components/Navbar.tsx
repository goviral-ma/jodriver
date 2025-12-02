import React, { useState, useEffect } from 'react';
import { User } from '../types';
import Logo from './Logo';
import { LogOut, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface NavbarProps {
  user: User | null;
  onLogin: () => void;
  onLogout: () => void;
  view: string;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogin, onLogout, view }) => {
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isLanding = view === 'landing';
  const navClass = isLanding 
    ? (scrolled ? 'bg-jo-dark/95 backdrop-blur-md shadow-md py-4' : 'bg-transparent py-6') 
    : 'bg-white shadow-sm py-4 sticky top-0 z-50';
  
  const textClass = isLanding ? 'text-white' : 'text-slate-800';

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${navClass}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Logo light={isLanding} />

        <div className="flex items-center gap-4 md:gap-6">
          
          {/* Language Switcher */}
          <div className="relative">
            <button 
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className={`flex items-center gap-1 font-medium text-sm hover:opacity-80 transition-opacity ${textClass}`}
            >
              <Globe size={18} />
              <span className="uppercase">{language}</span>
            </button>
            {langMenuOpen && (
              <div className="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-xl py-2 w-32 border border-slate-100 overflow-hidden text-slate-800">
                <button onClick={() => { setLanguage('en'); setLangMenuOpen(false); }} className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 ${language === 'en' ? 'font-bold text-jo-accent' : ''}`}>English</button>
                <button onClick={() => { setLanguage('fr'); setLangMenuOpen(false); }} className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 ${language === 'fr' ? 'font-bold text-jo-accent' : ''}`}>Français</button>
                <button onClick={() => { setLanguage('ar'); setLangMenuOpen(false); }} className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 ${language === 'ar' ? 'font-bold text-jo-accent' : ''}`}>العربية</button>
              </div>
            )}
          </div>

          {user ? (
            <div className="flex items-center gap-4">
               <div className="hidden md:flex items-center gap-3">
                 <img src={user.photoUrl} alt={user.name} className="w-9 h-9 rounded-full border-2 border-jo-accent" />
                 <span className={`font-medium ${textClass}`}>{user.name}</span>
               </div>
               <button 
                onClick={onLogout}
                className="p-2 rounded-full hover:bg-slate-200/20 transition-colors text-slate-400 hover:text-red-500"
                title={t('nav.logout')}
               >
                 <LogOut size={20} />
               </button>
            </div>
          ) : (
            <button 
              onClick={onLogin}
              className={`px-6 py-2.5 rounded-full font-semibold transition-all ${
                isLanding 
                  ? 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/20' 
                  : 'bg-jo-primary text-white hover:bg-jo-dark'
              }`}
            >
              {t('nav.login')}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;