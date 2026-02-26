import { create } from "zustand";

export const useAgentStore = create((set) => ({
  loading: false,
  runSummary: null,
  score: null,
  fixes: [],
  timeline: [],

  setLoading: (value) => set({ loading: value }),
  setRunSummary: (data) => set({ runSummary: data }),
  setScore: (data) => set({ score: data }),
  setFixes: (data) => set({ fixes: data }),
  setTimeline: (data) => set({ timeline: data }),
}));
