import React, { useState } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import AuthModal from './components/AuthModal';
import { ViewState, User } from './types';
import { AnimatePresence } from 'framer-motion';
import { LanguageProvider } from './contexts/LanguageContext';

const AppContent: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const handleLoginSuccess = () => {
    // Mock User Data
    const mockUser: User = {
      id: 'u123',
      name: 'Salim Bennani',
      email: 'salim@example.com',
      photoUrl: 'https://picsum.photos/seed/user123/100/100'
    };
    setUser(mockUser);
    setShowAuthModal(false);
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setView('landing');
  };

  const handleGetStarted = () => {
    if (user) {
      setView('dashboard');
    } else {
      setShowAuthModal(true);
    }
  };

  return (
    <div className="font-sans antialiased text-slate-900 min-h-screen flex flex-col">
      <Navbar 
        user={user} 
        onLogin={() => setShowAuthModal(true)} 
        onLogout={handleLogout}
        view={view}
      />

      <main className="flex-grow">
        {view === 'landing' && (
          <LandingPage onGetStarted={handleGetStarted} />
        )}

        {view === 'dashboard' && (
          <Dashboard />
        )}
      </main>

      <AnimatePresence>
        {showAuthModal && (
          <AuthModal 
            onClose={() => setShowAuthModal(false)} 
            onLoginSuccess={handleLoginSuccess}
          />
        )}
      </AnimatePresence>

      <footer className="bg-white border-t border-slate-100 py-12">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>© 2024 JoDriver Morocco. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-jo-primary">Privacy Policy</a>
            <a href="#" className="hover:text-jo-primary">Terms of Service</a>
            <a href="#" className="hover:text-jo-primary">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;