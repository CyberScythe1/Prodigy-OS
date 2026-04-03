'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { useAuthStore } from '@/store/useAuthStore';
import { useNotesStore } from '@/store/useNotesStore';
import { useStatsStore } from '@/store/useStatsStore';

export default function UserDashboard() {
  const { user } = useAuthStore();
  const { notes } = useNotesStore();
  const { jobsScanned, videosSummarized, fetchStats } = useStatsStore();

  React.useEffect(() => {
    if (user?.uid) {
      fetchStats(user.uid);
    }
  }, [user, fetchStats]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="w-full h-full flex flex-col space-y-6"
    >
      <header className="mb-8">
        <motion.h1 variants={itemVariants} className="text-4xl font-extrabold tracking-tight text-white mb-2">
          Welcome back, {user?.displayName?.split(' ')[0] || 'Explorer'}
        </motion.h1>
        <motion.p variants={itemVariants} className="text-gray-400 text-lg">
          Here's an overview of your intelligent workspace.
        </motion.p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Stat Card 1 */}
        <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-xl hover:bg-white/10 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400 font-medium">Notes Saved</h3>
            <span className="p-2 bg-purple-500/20 text-purple-400 rounded-lg">📝</span>
          </div>
          <p className="text-3xl font-bold text-white">{notes.length}</p>
          <div className="mt-4 w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
            <div className="bg-purple-500 h-full w-1/4 rounded-full" style={{ width: `${Math.min(notes.length * 10, 100)}%` }} />
          </div>
        </motion.div>

        {/* Stat Card 2 */}
        <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-xl hover:bg-white/10 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400 font-medium">Jobs Scanned</h3>
            <span className="p-2 bg-blue-500/20 text-blue-400 rounded-lg">💼</span>
          </div>
          <p className="text-3xl font-bold text-white">{jobsScanned}</p>
          <div className="mt-4 w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full w-1/3 rounded-full" style={{ width: `${Math.min(jobsScanned * 5, 100)}%` }} />
          </div>
        </motion.div>

        {/* Stat Card 3 */}
        <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-xl hover:bg-white/10 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400 font-medium">Videos Summarized</h3>
            <span className="p-2 bg-green-500/20 text-green-400 rounded-lg">📹</span>
          </div>
          <p className="text-3xl font-bold text-white">{videosSummarized}</p>
          <div className="mt-4 w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
            <div className="bg-green-500 h-full w-1/5 rounded-full" style={{ width: `${Math.min(videosSummarized * 10, 100)}%` }} />
          </div>
        </motion.div>
      </div>

      <motion.div variants={itemVariants} className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Ready to leverage AI?</h2>
        <p className="text-gray-400 max-w-md">Select an application from the sidebar to start exploring, analyzing, or summarizing data with Prodigy OS.</p>
      </motion.div>
    </motion.div>
  );
}
