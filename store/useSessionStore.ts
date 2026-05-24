import { create } from "zustand";
import { persist } from "zustand/middleware";

// store qovluğundan 1 addım çölə çıxıb types qovluğuna giririk
import type { Session } from "../types/session";
import type { AppSettings } from "../types/settings";
import { DEFAULT_SETTINGS } from "../types/settings";


interface SessionStore {
  sessions: Session[];
  settings: AppSettings;
  addSession: (s: Omit<Session, "id" | "completedAt">) => void;
  clearHistory: () => void;
  updateSettings: (newSettings: AppSettings) => void;
  
  // Selectors (Dinamik hesablanan məlumatlar)
  getTodayCount: () => number;
}

export const useSessionStore = create<SessionStore>()(
  persist(
    (set, get) => ({
      sessions: [],
      settings: DEFAULT_SETTINGS,

      addSession: (s) => set((state) => ({
        sessions: [
          ...state.sessions,
          {
            ...s,
            id: crypto.randomUUID(), // Unikal ID yaradırıq
            completedAt: new Date().toISOString(), // Anlıq vaxtı qeyd edirik
          },
        ],
      })),

      clearHistory: () => set({ sessions: [] }),

// store/useSessionStore.ts daxilindəki actions hissəsi bu cür olmalıdır:
updateSettings: (newSettings) => 
  set((state) => ({
    settings: {
      ...state.settings,
      ...newSettings
    }
  })),
      getTodayCount: () => {
        const todayStr = new Date().toDateString();
        return get().sessions.filter(
          (s) => new Date(s.completedAt).toDateString() === todayStr && s.wasCompleted
        ).length;
      },
    }),
    {
      name: "focusflow-sessions-storage", // localStorage-dəki açar adı
    }
  )
);