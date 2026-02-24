import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Registration } from './components/Registration';
import { EMR } from './components/EMR';
import { Pharmacy } from './components/Pharmacy';
import { motion, AnimatePresence } from 'motion/react';

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3, ease: 'easeOut' }}
    className="p-8 max-w-7xl mx-auto w-full"
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<PageWrapper><Dashboard /></PageWrapper>} />
              <Route path="/registration" element={<PageWrapper><Registration /></PageWrapper>} />
              <Route path="/emr" element={<PageWrapper><EMR /></PageWrapper>} />
              <Route path="/opd" element={<PageWrapper><EMR /></PageWrapper>} />
              <Route path="/ipd" element={<PageWrapper><EMR /></PageWrapper>} />
              <Route path="/pharmacy" element={<PageWrapper><Pharmacy /></PageWrapper>} />
              <Route path="/billing" element={<PageWrapper><EMR /></PageWrapper>} />
              <Route path="/appointments" element={<PageWrapper><Dashboard /></PageWrapper>} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </Router>
  );
}
