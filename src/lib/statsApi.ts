import { doc, getDoc, setDoc, updateDoc, increment } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export const statsApi = {
  getStats: async (userId: string) => {
    const docRef = doc(db, 'prodigy_stats', userId);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return snap.data() as { jobsScanned: number; videosSummarized: number };
    }
    return { jobsScanned: 0, videosSummarized: 0 };
  },
  
  incrementJobs: async (userId: string) => {
    const docRef = doc(db, 'prodigy_stats', userId);
    try {
      await updateDoc(docRef, { jobsScanned: increment(1) });
    } catch (e: any) {
      if (e.code === 'not-found') {
        await setDoc(docRef, { jobsScanned: 1, videosSummarized: 0 });
      }
    }
  },

  incrementVideos: async (userId: string) => {
    const docRef = doc(db, 'prodigy_stats', userId);
    try {
      await updateDoc(docRef, { videosSummarized: increment(1) });
    } catch (e: any) {
      if (e.code === 'not-found') {
        await setDoc(docRef, { jobsScanned: 0, videosSummarized: 1 });
      }
    }
  }
};
