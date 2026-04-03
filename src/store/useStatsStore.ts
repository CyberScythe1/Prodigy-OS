import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface StatsState {
  jobsScanned: number;
  videosSummarized: number;
  incrementJobs: () => void;
  incrementVideos: () => void;
}

export const useStatsStore = create<StatsState>()(
  persist(
    (set) => ({
      jobsScanned: 0,
      videosSummarized: 0,
      incrementJobs: () => set((state) => ({ jobsScanned: state.jobsScanned + 1 })),
      incrementVideos: () => set((state) => ({ videosSummarized: state.videosSummarized + 1 })),
    }),
    {
      name: 'prodigyos-stats',
    }
  )
);
