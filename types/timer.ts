export type TimerPhase = "focus" | "short_break" | "long_break";

export type TimerStatus = "idle" | "running" | "paused" | "finished" | "skipped";
export interface TimerState {
  phase: TimerPhase;
  status: TimerStatus;
  secondsLeft: number;
  currentCycle: number;          // Uzun fasilədən əvvəlki dövr sayı (1-4)
  totalCycles: number;           // Settings-dən gələn hədəf dövr sayı
  activeProjectTag: string | null;
}