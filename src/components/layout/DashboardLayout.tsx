'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/store/useAuthStore';
import { auth } from '@/lib/firebase';
import dynamic from 'next/dynamic';

const UserDashboard = dynamic(() => import('@/components/apps/UserDashboard'), {
  loading: () => <div className="h-full flex items-center justify-center text-gray-400">Loading Dashboard...</div>
});
const AdminDashboard = dynamic(() => import('@/components/apps/AdminDashboard'), {
  loading: () => <div className="h-full flex items-center justify-center text-gray-400">Loading Admin Panel...</div>
});
const NotesApp = dynamic(() => import('@/components/apps/NotesApp'), {
  loading: () => <div className="h-full flex items-center justify-center text-gray-400">Loading Notes Saver...</div>
});
const JobSearchApp = dynamic(() => import('@/components/apps/JobSearchApp'), {
  loading: () => <div className="h-full flex items-center justify-center text-gray-400">Loading AI Job Search...</div>
});
const YouTubeSummarizer = dynamic(() => import('@/components/apps/YouTubeSummarizer'), {
  loading: () => <div className="h-full flex items-center justify-center text-gray-400">Loading YouTube AI...</div>
});

type AppId = 'user-dashboard' | 'admin-dashboard' | 'notes-app' | 'job-search' | 'youtube-summarizer';

const NAV_ITEMS = [
  { id: 'user-dashboard', label: 'Overview', icon: '🏠' },
  { id: 'notes-app', label: 'Notes Saver', icon: '📝' },
  { id: 'job-search', label: 'AI Job Search', icon: '💼' },
  { id: 'youtube-summarizer', label: 'YouTube AI', icon: '📹' },
  { id: 'admin-dashboard', label: 'Admin Panel', icon: '🛡️' },
];

export default function DashboardLayout() {
  const { user } = useAuthStore();
  const [activeApp, setActiveApp] = useState<AppId>('user-dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleLogout = async () => {
    try {
      await auth.signOut();
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const renderApp = () => {
    switch (activeApp) {
      case 'user-dashboard': return <UserDashboard />;
      case 'admin-dashboard': return <AdminDashboard />;
      case 'notes-app': return <NotesApp />;
      case 'job-search': return <JobSearchApp />;
      case 'youtube-summarizer': return <YouTubeSummarizer />;
      default: return <UserDashboard />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#0a0a0a] text-white font-sans overflow-hidden">
      
      {/* Sidebar Navigation */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="h-full bg-white/5 border-r border-white/10 flex flex-col backdrop-blur-3xl relative z-20 flex-shrink-0"
      >
        <div className="p-6 flex items-center justify-between">
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 whitespace-nowrap"
              >
                Prodigy OS
              </motion.div>
            )}
          </AnimatePresence>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 px-4 mt-6 space-y-2 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveApp(item.id as AppId)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeApp === item.id 
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(37,99,235,0.15)]' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <AnimatePresence>
                {isSidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          ))}
        </nav>

        {/* User Profile Area */}
        <div className="p-4 border-t border-white/10">
          <div className={`flex items-center gap-3 p-3 rounded-xl bg-black/20 ${!isSidebarOpen && 'justify-center'}`}>
            <img 
              src={user?.photoURL || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'} 
              alt="User" 
              className="w-10 h-10 rounded-full border border-white/20"
            />
            <AnimatePresence>
              {isSidebarOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, display: 'none' }}
                  className="flex-1 min-w-0"
                >
                  <p className="text-sm font-medium text-white truncate">{user?.displayName || 'User'}</p>
                  <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                </motion.div>
              )}
            </AnimatePresence>
            {isSidebarOpen && (
              <button 
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors ml-auto"
                title="Log Out"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden bg-[#050505]">
        {/* Subtle global gradient background */}
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none" />
        
        <div className="h-full w-full overflow-y-auto p-4 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeApp}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full max-w-7xl mx-auto"
            >
              {renderApp()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

    </div>
  );
}
