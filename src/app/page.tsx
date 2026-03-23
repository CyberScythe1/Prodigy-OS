'use client';

import React, { useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import ModernLoginGateway from '@/components/auth/ModernLoginGateway';
import { auth } from '@/lib/firebase';
import { useAuthStore } from '@/store/useAuthStore';

export default function Home() {
  const { user, loading, setUser, setLoading } = useAuthStore();

  useEffect(() => {
    // Listen for Firebase Auth state changes globally
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [setUser, setLoading]);

  if (loading) {
    return <div className="min-h-screen bg-black flex items-center justify-center text-white">Loading Prodigy OS...</div>;
  }

  if (!user) {
    return <ModernLoginGateway />;
  }

  return <DashboardLayout />;
}
