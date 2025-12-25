
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { Vault } from './views/Vault';
import { Mastery } from './views/Mastery';
import { Journal } from './views/Journal';
import { QuickAddModal } from './components/QuickAddModal';

const AppContent: React.FC = () => {
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl + K for Search/Add
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsQuickAddOpen(true);
      }
      // Ctrl + V for Vault
      if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
        e.preventDefault();
        window.location.hash = '/vault';
      }
      // Ctrl + M for Mastery
      if ((e.ctrlKey || e.metaKey) && e.key === 'm') {
        e.preventDefault();
        window.location.hash = '/mastery';
      }
      // Ctrl + J for Journal
      if ((e.ctrlKey || e.metaKey) && e.key === 'j') {
        e.preventDefault();
        window.location.hash = '/journal';
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <Layout onQuickAdd={() => setIsQuickAddOpen(true)}>
      <Routes>
        <Route path="/vault" element={<Vault />} />
        <Route path="/mastery" element={<Mastery />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/" element={<Navigate to="/vault" />} />
        <Route path="*" element={<Navigate to="/vault" />} />
      </Routes>
      <QuickAddModal isOpen={isQuickAddOpen} onClose={() => setIsQuickAddOpen(false)} />
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <AppContent />
      </Router>
    </AppProvider>
  );
};

export default App;
