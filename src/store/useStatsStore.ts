import { create } from 'zustand';
import { statsApi } from '@/lib/statsApi';

interface StatsState {
  jobsScanned: number;
  videosSummarized: number;
  loading: boolean;
  
  fetchStats: (userId: string) => Promise<void>;
  incrementJobs: (userId: string) => Promise<void>;
  incrementVideos: (userId: string) => Promise<void>;
}

export const useStatsStore = create<StatsState>((set) => ({
  jobsScanned: 0,
  videosSummarized: 0,
  loading: false,

  fetchStats: async (userId: string) => {
    set({ loading: true });
    try {
      const data = await statsApi.getStats(userId);
      set({ jobsScanned: data.jobsScanned || 0, videosSummarized: data.videosSummarized || 0, loading: false });
    } catch (e) {
      console.error('Failed to fetch stats', e);
      set({ loading: false });
    }
  },

  incrementJobs: async (userId: string) => {
    set((state) => ({ jobsScanned: state.jobsScanned + 1 }));
    try {
      await statsApi.incrementJobs(userId);
    } catch (e) {
      console.error(e);
    }
  },

  incrementVideos: async (userId: string) => {
    set((state) => ({ videosSummarized: state.videosSummarized + 1 }));
    try {
      await statsApi.incrementVideos(userId);
    } catch (e) {
      console.error(e);
    }
  }
}));
