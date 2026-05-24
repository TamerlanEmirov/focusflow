import type { TimerPhase } from "./timer";

export interface Session {
  id: string;
  phase: TimerPhase;
  projectTag: string | null;
  durationSeconds: number;
  completedAt: string;
  wasCompleted: boolean;
}

export type SessionsByDay = Record<string, Session[]>;