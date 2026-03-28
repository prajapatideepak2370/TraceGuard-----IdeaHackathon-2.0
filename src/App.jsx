import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import DashboardOverview from './components/DashboardOverview';
import AlertsPage from './components/AlertsPage';
import FundFlowGraph from './components/FundFlowGraph';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'alerts':
        return <AlertsPage />;
      case 'flow':
        return <FundFlowGraph />;
      case 'transactions':
      case 'insights':
      case 'settings':
        return (
          <div className="flex flex-col items-center justify-center h-full min-h-[60vh] text-center p-8">
            <div className="w-24 h-24 rounded-3xl bg-slate-900 border border-border flex items-center justify-center mb-6">
              <span className="text-4xl">🏗️</span>
            </div>
            <h3 className="text-2xl font-black text-slate-100 mb-2 uppercase tracking-tight">System Under Construction</h3>
            <p className="text-slate-500 max-w-md font-medium">
              The {activeTab} module is currently being optimized for high-throughput behavioral analytics. Check back shortly.
            </p>
          </div>
        );
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary-neon font-sans">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen}
      />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        <div className="flex-1 overflow-y-auto bg-slate-950/20 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Background ambient glows */}
      <div className="fixed top-0 left-0 w-[50vw] h-[50vh] bg-primary/5 blur-[120px] -z-10 rounded-full pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[40vw] h-[40vh] bg-secondary/5 blur-[120px] -z-10 rounded-full pointer-events-none" />
    </div>
  );
};

export default App;
