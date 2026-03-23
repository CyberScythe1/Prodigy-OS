'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/store/useAuthStore';

// In a real app, this would be an array of admin emails from env vars
// For local testing, we might fall back or just show a warning
const ADMIN_EMAILS = (process.env.NEXT_PUBLIC_ADMIN_EMAILS || '').split(',');

export default function AdminDashboard() {
  const { user } = useAuthStore();
  
  // Basic client-side check. Real security requires server-side checks.
  const isAdmin = user && user.email && ADMIN_EMAILS.includes(user.email);

  if (!isAdmin && process.env.NODE_ENV !== 'development') {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center text-center p-8 bg-black/40 rounded-3xl border border-red-500/20">
        <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-white mb-4">Access Denied</h1>
        <p className="text-gray-400 max-w-md">You do not have the required administrative privileges to view this section.</p>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full h-full flex flex-col space-y-6"
    >
      <header className="mb-6 flex justify-between items-end border-b border-white/10 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            Admin Panel <span className="px-3 py-1 bg-red-500/20 text-red-400 text-xs rounded-full uppercase tracking-wider font-bold">Secure</span>
          </h1>
          <p className="text-gray-400 mt-2">Manage users and global system analytics.</p>
        </div>
      </header>

      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-xl">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-xl font-bold text-white">Registered Users</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 text-gray-400 text-sm">
                <th className="p-4 font-medium border-b border-white/10">User</th>
                <th className="p-4 font-medium border-b border-white/10">Email</th>
                <th className="p-4 font-medium border-b border-white/10">Role</th>
                <th className="p-4 font-medium border-b border-white/10">Status</th>
                <th className="p-4 font-medium border-b border-white/10 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={user?.photoURL || ''} alt="" className="w-8 h-8 rounded-full bg-gray-700" />
                    <span className="text-white font-medium">{user?.displayName || 'Current User'}</span>
                  </div>
                </td>
                <td className="p-4 text-gray-300">{user?.email}</td>
                <td className="p-4">
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full font-medium">Admin</span>
                </td>
                <td className="p-4">
                  <span className="flex items-center gap-2 text-green-400 text-sm"><span className="w-2 h-2 rounded-full bg-green-500"></span> Active</span>
                </td>
                <td className="p-4 text-right">
                  <button className="text-gray-400 hover:text-white transition-colors">Manage</button>
                </td>
              </tr>
              {/* This table will ultimately be populated by Firebase Admin SDK fetching via a secure API route */}
            </tbody>
          </table>
        </div>
        
        <div className="p-6 bg-black/20 text-center border-t border-white/10">
          <p className="text-sm text-gray-500">More users will appear here once the backend Firebase Admin integration is complete.</p>
        </div>
      </div>
    </motion.div>
  );
}
