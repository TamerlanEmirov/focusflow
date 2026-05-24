import { create } from "zustand";
import { persist } from "zustand/middleware"; // 🔥 Daimi yaddaş üçün əlavə olundu

// store qovluğundan 1 addım çölə çıxıb types qovluğuna giririk
import type { TimerPhase, TimerState } from "../types/timer";
import type { AppSettings } from "../types/settings";
import { DEFAULT_SETTINGS } from "../types/settings";

// Pomodoro məntiqini idarə edən dövriyyə funksiyası
export const resolveNextPhase = (
  currentPhase: TimerPhase,
  currentCycle: number,
  totalCycles: number
): { phase: TimerPhase; currentCycle: number } => {
  if (currentPhase === "focus") {
    if (currentCycle >= totalCycles) {
      return { phase: "long_break", currentCycle };
    }
    return { phase: "short_break", currentCycle };
  } else if (currentPhase === "short_break") {
    return { phase: "focus", currentCycle: currentCycle + 1 };
  } else {
    return { phase: "focus", currentCycle: 1 };
  }
};

interface TimerStore extends TimerState {
  start: () => void;
  pause: () => void;
  resume: () => void;
  skip: () => void;
  reset: () => void;
  tick: () => void;
  setTag: (tag: string | null) => void;
  applySettings: (s: Pick<AppSettings, "focusDuration" | "cyclesBeforeLongBreak">) => void;
}

const INITIAL_STATE: TimerState = {
  phase: "focus",
  status: "idle",
  secondsLeft: DEFAULT_SETTINGS.focusDuration * 60,
  currentCycle: 1,
  totalCycles: DEFAULT_SETTINGS.cyclesBeforeLongBreak,
  activeProjectTag: null,
};

export const useTimerStore = create<TimerStore>()(
  persist(
    (set, get) => ({
      ...INITIAL_STATE,

      start: () => set({ status: "running" }),
      pause: () => set({ status: "paused" }),
      resume: () => set({ status: "running" }),
      
      // 🔥 Skip artıq statusu birbaşa "skipped" edir ki, hook bunu anında hiss edib seansı yazsın
      skip: () => set({ status: "skipped" }), 
      
      reset: () => set({ 
        status: "idle", 
        phase: "focus",
        currentCycle: 1,
        secondsLeft: DEFAULT_SETTINGS.focusDuration * 60 
      }),
      
      tick: () => {
        const { secondsLeft } = get();
        if (secondsLeft > 0) {
          return set({ secondsLeft: secondsLeft - 1 });
        }
        set({ status: "finished" }); // Saniyə 0-landığı an status finished olur
      },
      
      setTag: (tag) => set({ activeProjectTag: tag }),
      
      applySettings: ({ focusDuration, cyclesBeforeLongBreak }) =>
        set({
          ...INITIAL_STATE,
          secondsLeft: focusDuration * 60,
          totalCycles: cyclesBeforeLongBreak,
        }),
    }),
    {
      name: "focusflow-timer-storage", // Brauzer yaddaşındakı unikal adı
    }
  )
);