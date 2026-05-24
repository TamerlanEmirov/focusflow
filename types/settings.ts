export interface AppSettings {
  focusDuration: number;         // Dəqiqə ilə: 1–90
  shortBreakDuration: number;    // Dəqiqə ilə: 1–30
  longBreakDuration: number;     // Dəqiqə ilə: 1–60
  cyclesBeforeLongBreak: number; // Neçə turlar sonra uzun fasilə verilsin: 2–8
  autoStartBreaks: boolean;
  autoStartFocus: boolean;
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  projects: string[];            // İstifadəçinin yaratdığı layihə etiketləri (məs: "Kodlaşdırma", "Kitab")
}

export const DEFAULT_SETTINGS: AppSettings = {
  focusDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  cyclesBeforeLongBreak: 4,
  autoStartBreaks: false,
  autoStartFocus: false,
  soundEnabled: true,
  notificationsEnabled: false,
  projects: ["Work", "Study", "Personal"],
};