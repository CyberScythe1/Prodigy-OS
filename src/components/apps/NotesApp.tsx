'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNotesStore } from '@/store/useNotesStore';
import { useAuthStore } from '@/store/useAuthStore';

export default function NotesApp() {
  const { user } = useAuthStore();
  const { topics, notes, fetchData, addTopic, addNote, updateNote, deleteTopic, deleteNote, clearData } = useNotesStore();
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [view, setView] = useState<'folders' | 'notes' | 'editor'>('folders');
  const [isMobile, setIsMobile] = useState(false);
  const [newTopicName, setNewTopicName] = useState('');
  const [newNoteName, setNewNoteName] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // Custom Confirmation States replacing problematic window.confirm
  const [confirmDeleteNoteId, setConfirmDeleteNoteId] = useState<string | null>(null);
  const [confirmDeleteFolderId, setConfirmDeleteFolderId] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const selectedNote = notes.find(n => n.id === selectedNoteId);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    if (user) {
      fetchData(user.uid);
    } else {
      clearData();
    }
    return () => window.removeEventListener('resize', checkMobile);
  }, [user, fetchData, clearData]);

  const handleTopicSelect = (id: string) => {
    setSelectedTopicId(id);
    setSelectedNoteId(null);
    if (isMobile) setView('notes');
  };

  const handleNoteSelect = (id: string) => {
    setSelectedNoteId(id);
    if (isMobile) setView('editor');
  };

  const handleBack = () => {
    if (view === 'editor') setView('notes');
    else if (view === 'notes') setView('folders');
  };

  const handleAddTopic = () => {
    if (newTopicName.trim() && user) {
      addTopic(user.uid, newTopicName.trim());
      setNewTopicName('');
    }
  };

  const handleAddNote = () => {
    if (selectedTopicId && user && newNoteName.trim()) {
      addNote(user.uid, selectedTopicId, newNoteName.trim());
      setNewNoteName('');
    }
  };

  const visibleNotes = notes.filter(n => n.topicId === selectedTopicId);

  if (!user) {
    return (
      <div className="h-full flex items-center justify-center text-center p-8 bg-black/40 rounded-3xl border border-white/10">
        <h2 className="text-2xl font-bold text-white mb-2">Authentication Required</h2>
        <p className="text-gray-400">Please log in to use Notes Saver.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row h-full w-full gap-4 md:gap-6 bg-transparent text-white font-sans overflow-hidden">
      
      {/* Column 1: Folders */}
      {(!isMobile || view === 'folders') && (
        <motion.div 
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          className={`${isMobile ? 'w-full' : 'w-64'} h-full flex flex-col bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl overflow-hidden shadow-2xl shrink-0`}
        >
          <div className="p-4 border-b border-white/10 bg-white/5">
            <h2 className="text-lg font-bold mb-4">Folders</h2>
            <div className="flex gap-2 items-center">
              <input
                type="text"
                placeholder="New Folder..."
                value={newTopicName}
                onChange={(e) => setNewTopicName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddTopic()}
                className="flex-1 h-10 min-w-0 bg-black/40 border border-white/10 rounded-lg px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-shadow"
              />
              <button 
                onClick={handleAddTopic} 
                disabled={!newTopicName.trim()}
                className="h-10 w-10 shrink-0 aspect-square flex items-center justify-center bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                title="Create Folder"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
            {selectedTopicId && (
              <button
                onClick={() => {
                  if (confirmDeleteFolderId === selectedTopicId) {
                    deleteTopic(selectedTopicId);
                    setSelectedTopicId(null);
                    setSelectedNoteId(null);
                    setConfirmDeleteFolderId(null);
                    showToast('Folder deleted successfully!');
                  } else {
                    setConfirmDeleteFolderId(selectedTopicId);
                    setTimeout(() => setConfirmDeleteFolderId(null), 3000);
                  }
                }}
                className={`w-full mt-3 text-sm py-2 rounded-lg transition-colors border ${
                  confirmDeleteFolderId === selectedTopicId 
                    ? 'bg-red-600/80 text-white border-red-500 font-bold' 
                    : 'text-red-400 hover:bg-red-500/10 border-red-500/20'
                }`}
              >
                {confirmDeleteFolderId === selectedTopicId ? 'Click Again to Confirm' : 'Delete Selected Folder'}
              </button>
            )}
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {topics.length === 0 && <p className="text-gray-500 text-sm text-center mt-4">No folders yet.</p>}
            {topics.map(topic => (
              <button
                key={topic.id}
                onClick={() => handleTopicSelect(topic.id)}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors ${
                  selectedTopicId === topic.id 
                    ? 'bg-blue-600/20 border border-blue-500/30 text-blue-300 shadow-[0_0_10px_rgba(37,99,235,0.1)]' 
                    : 'hover:bg-white/5 text-gray-300 border border-transparent'
                }`}
              >
                <span>📁</span>
                <span className="truncate font-medium">{topic.name}</span>
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Column 2: Notes List */}
      {(!isMobile || view === 'notes') && (
        <motion.div 
          initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
          className={`${isMobile ? 'w-full' : 'w-72'} h-full flex flex-col bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl overflow-hidden shadow-2xl shrink-0`}
        >
          <div className="p-4 border-b border-white/10 bg-white/5">
            <div className="flex items-center gap-3 mb-4">
              {isMobile && (
                <button onClick={handleBack} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400">
                  ←
                </button>
              )}
              <h2 className="text-lg font-bold truncate">
                {selectedTopicId ? topics.find(t => t.id === selectedTopicId)?.name : 'Notes'}
              </h2>
            </div>
            
            {/* New Note Creation Field */}
            {selectedTopicId && (
              <div className="flex gap-2 items-center">
                <input
                  type="text"
                  placeholder="New Note Title..."
                  value={newNoteName}
                  onChange={(e) => setNewNoteName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddNote()}
                  className="flex-1 h-10 min-w-0 bg-black/40 border border-white/10 rounded-lg px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-shadow"
                />
                <button
                  onClick={handleAddNote}
                  disabled={!newNoteName.trim()}
                  className="h-10 w-10 shrink-0 aspect-square flex items-center justify-center bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors shadow-lg shadow-blue-500/20"
                  title="Create Note"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
            )}
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {!selectedTopicId && (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 p-6 text-center">
                <span>👈</span>
                <p className="mt-2 text-sm">Select a folder to view its notes.</p>
              </div>
            )}
            {selectedTopicId && visibleNotes.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 p-6 text-center">
                <span className="text-2xl mb-2">📄</span>
                <p className="text-sm">This folder is empty. Create a note to get started.</p>
              </div>
            )}
            
            {visibleNotes.map(note => (
              <button
                key={note.id}
                onClick={() => handleNoteSelect(note.id)}
                className={`w-full text-left px-4 py-4 rounded-xl flex flex-col gap-1 transition-colors ${
                  selectedNoteId === note.id 
                    ? 'bg-blue-600/20 border border-blue-500/30 text-white shadow-[0_0_10px_rgba(37,99,235,0.1)]' 
                    : 'hover:bg-white/5 text-gray-400 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2 w-full">
                  <span className="text-lg">📄</span>
                  <span className="font-semibold truncate flex-1">{note.title || 'Untitled Note'}</span>
                </div>
                {note.content && (
                  <span className="text-xs text-gray-500 truncate pl-7">
                    {note.content.substring(0, 40)}...
                  </span>
                )}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Column 3: Editor */}
      {(!isMobile || view === 'editor') && (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="flex-1 h-full flex flex-col bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl overflow-hidden shadow-2xl relative"
        >
          {selectedNote ? (
            <>
              <div className="p-4 border-b border-white/10 bg-white/5 flex items-center gap-3">
                {isMobile && (
                  <button onClick={handleBack} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400">
                    ←
                  </button>
                )}
                <input
                  type="text"
                  value={selectedNote.title}
                  onChange={(e) => updateNote(selectedNote.id, selectedNote.content, e.target.value)}
                  className="flex-1 bg-transparent border-none text-xl font-bold text-white focus:outline-none focus:ring-0 placeholder-gray-500"
                  placeholder="Note Title"
                />
                <button 
                  onClick={() => {
                    if (confirmDeleteNoteId === selectedNote.id) {
                      deleteNote(selectedNote.id);
                      setSelectedNoteId(null);
                      setConfirmDeleteNoteId(null);
                      if (isMobile) setView('notes');
                      showToast('Note deleted successfully!');
                    } else {
                      setConfirmDeleteNoteId(selectedNote.id);
                      setTimeout(() => setConfirmDeleteNoteId(null), 3000);
                    }
                  }}
                  className={`p-2 rounded-lg transition-colors shrink-0 flex items-center justify-center ${
                    confirmDeleteNoteId === selectedNote.id 
                      ? 'bg-red-500 hover:bg-red-600 text-white' 
                      : 'text-gray-400 hover:text-red-400 hover:bg-red-500/10'
                  }`}
                  title="Delete Note"
                >
                  {confirmDeleteNoteId === selectedNote.id ? (
                    <span className="text-sm font-bold px-2">Sure?</span>
                  ) : (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  )}
                </button>
              </div>
              <textarea
                value={selectedNote.content}
                onChange={(e) => updateNote(selectedNote.id, e.target.value)}
                placeholder="Start typing your note here..."
                className="flex-1 w-full bg-transparent p-6 text-gray-300 resize-none focus:outline-none leading-relaxed"
                spellCheck={false}
              />
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 p-8 text-center bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 to-transparent">
              {isMobile && (
                <button onClick={handleBack} className="absolute top-4 left-4 p-2 hover:bg-white/10 rounded-lg transition-colors flex items-center gap-2">
                  ← <span>Back</span>
                </button>
              )}
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10">
                <span className="text-4xl text-gray-600">✍️</span>
              </div>
              <h3 className="text-xl font-medium text-gray-300 mb-2">No Note Selected</h3>
              <p className="max-w-sm">Select a note from the previous column or create a new one to start writing.</p>
            </div>
          )}
        </motion.div>
      )}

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
    </div>
  );
}
