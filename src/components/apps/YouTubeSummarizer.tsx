'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/store/useAuthStore';
import { useNotesStore } from '@/store/useNotesStore';
import { useStatsStore } from '@/store/useStatsStore';

export default function YouTubeSummarizer() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<any | null>(null);
  
  const { user } = useAuthStore();
  const { topics, addNote, fetchData } = useNotesStore();
  const [selectedTopic, setSelectedTopic] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  useEffect(() => {
    if (user && topics.length === 0) {
      fetchData(user.uid);
    }
  }, [user, topics.length, fetchData]);

  useEffect(() => {
    if (topics.length > 0 && !selectedTopic) {
      setSelectedTopic(topics[0].id);
    }
  }, [topics, selectedTopic]);

  const handleSummarize = async () => {
    if (!url.trim()) return;
    
    setLoading(true);
    setResult(null);
    setProgress(10); 

    try {
      const progressInterval = setInterval(() => {
        setProgress(p => (p < 90 ? p + 5 : p));
      }, 500);

      const token = await user?.getIdToken();

      const response = await fetch('/api/youtube-summarizer', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ url })
      });

      const data = await response.json();
      
      clearInterval(progressInterval);
      setProgress(100);

      if (!response.ok) {
        throw new Error(data.error || 'Failed to summarize video');
      }

      setResult(data);
      if (user?.uid) useStatsStore.getState().incrementVideos(user.uid);
    } catch (err: any) {
      console.error(err);
      setResult({ title: 'Error', summary: err.message, bullets: [] });
    } finally {
      setTimeout(() => setLoading(false), 500); 
    }
  };

  const handleSaveToNotes = async () => {
    if (!user || !selectedTopic || !result || result.title === 'Error') return;
    setSaving(true);
    try {
      const content = `${result.summary}\n\nKey Insights:\n${result.bullets.map((b: string) => `- ${b}`).join('\n')}`;
      await addNote(user.uid, selectedTopic, result.title, content);
      showToast('Saved to notes successfully!');
    } catch (e) {
      console.error(e);
      showToast('Failed to save to notes.');
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-black/40 rounded-3xl border border-white/10">
        <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Authentication Required</h2>
        <p className="text-gray-400 max-w-md">YouTube Summarizer connects to Google Gemini APIs and requires network authentication. Please sign in.</p>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col h-full w-full gap-6 bg-transparent text-white font-sans"
    >
      {/* Header and Input Area */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl shadow-2xl shrink-0">
        <h1 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
          <span className="p-2 bg-red-500/20 text-red-400 rounded-lg text-sm">📹</span>  
          YouTube AI Summarizer
        </h1>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-xs font-medium text-gray-400 mb-1 ml-1 uppercase tracking-wider">Video URL <span className="text-red-400">*</span></label>
            <input 
              type="text"
              placeholder="https://youtube.com/watch?v=..."
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-shadow"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSummarize()}
            />
          </div>
          <div className="md:mt-6">
            <button 
              onClick={handleSummarize} 
              disabled={loading || !url.trim()}
              className="w-full md:w-auto bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-3 rounded-xl font-bold transition-colors shadow-lg shadow-red-500/20 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : 'Generate Summary'}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {loading && (
            <motion.div 
              initial={{ height: 0, opacity: 0, marginTop: 0 }}
              animate={{ height: 'auto', opacity: 1, marginTop: 20 }}
              exit={{ height: 0, opacity: 0, marginTop: 0 }}
              className="overflow-hidden"
            >
              <div className="w-full bg-black/40 rounded-full h-2 overflow-hidden border border-white/5 mt-2">
                <motion.div 
                  className="bg-gradient-to-r from-red-600 to-orange-500 h-full rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Results Area */}
      <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl overflow-hidden shadow-2xl flex flex-col relative w-full h-full max-h-full">
        {result ? (
          <div className="flex flex-col h-full">
            <div className="p-6 border-b border-white/10 bg-white/5">
              <h2 className="text-xl font-bold text-white break-words">{result.title}</h2>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Executive Summary</h3>
                <p className="text-gray-300 leading-relaxed text-lg">{result.summary}</p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Key Insights</h3>
                <ul className="space-y-3">
                  {result.bullets.map((bullet: string, i: number) => (
                    <li key={i} className="flex gap-3 text-gray-300 bg-white/5 p-4 rounded-xl border border-white/5">
                      <span className="text-red-400 mt-1">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Save Action Panel */}
            {user && result.title !== 'Error' && (
              <div className="p-4 border-t border-white/10 bg-black/20 flex flex-col md:flex-row items-center justify-between gap-4 shrink-0">
                <div className="text-sm text-gray-400 font-medium">Save this summary to your notes:</div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                  {topics.length > 0 ? (
                    <>
                      <select 
                        className="flex-1 md:w-48 bg-black/40 border border-white/10 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500/50 appearance-none"
                        value={selectedTopic}
                        onChange={(e) => setSelectedTopic(e.target.value)}
                      >
                        {topics.map(t => (
                          <option key={t.id} value={t.id}>{t.name}</option>
                        ))}
                      </select>
                      <button 
                        onClick={handleSaveToNotes} 
                        disabled={saving || !selectedTopic}
                        className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white px-6 py-2 rounded-lg font-bold transition-colors shadow-lg shadow-purple-500/20 whitespace-nowrap"
                      >
                        {saving ? 'Saving...' : '💾 Save Note'}
                      </button>
                    </>
                  ) : (
                    <span className="text-sm text-red-400 italic">Create a folder in Notes Saver first.</span>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 py-12">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/10">
              <span className="text-2xl">✨</span>
            </div>
            <p className="text-lg text-gray-400 mb-1">Waiting for video...</p>
            <p className="text-sm max-w-sm">Paste a YouTube link above to generate an intelligent AI summary and extract key insights instantly.</p>
          </div>
        )}
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="absolute bottom-8 left-1/2 bg-green-500 text-white px-6 py-3 rounded-2xl shadow-[0_10px_40px_rgba(34,197,94,0.3)] border border-green-400 z-50 flex items-center gap-3 font-bold"
          >
            <span className="text-xl">✅</span> {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
