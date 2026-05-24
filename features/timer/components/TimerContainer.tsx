import { useSessionStore } from "../../../store/useSessionStore";
import { useTimerStore } from "../../../store/useTimerStore";
import { Button } from "../../../src/components/ui/button";
import { useTimer } from "../hooks/useTimer";
import { TimerRing } from "./TimerRing";


export const TimerContainer = () => {
  // Bayaq yazdığımız ağıllı hook-dan məlumatları çağırırıq
  const { status, phase, secondsLeft, currentCycle, totalCycles, skip } = useTimer();
  const { start, pause, reset } = useTimerStore();
  const { settings } = useSessionStore();

  // Saniyəni təmiz "25:00" formatına salan köməkçi məntiq
  const formatTime = (totalSeconds: number): string => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  // Halqanın tam rənglənməsi üçün başlanğıc ümumi saniyəni tapırıq
  let totalSecondsForPhase = settings.focusDuration * 60;
  if (phase === "short_break") totalSecondsForPhase = settings.shortBreakDuration * 60;
  if (phase === "long_break") totalSecondsForPhase = settings.longBreakDuration * 60;

  // Fazaların ekrandakı minimalist adları
  const phaseLabels: Record<typeof phase, string> = {
    focus: "Focus Session",
    short_break: "Short Break",
    long_break: "Long Break",
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-8 text-center">
      {/* Üst hissə: Mövcud Faza və Tur sayı */}
      <div className="space-y-1">
        <h2 className="text-sm font-medium tracking-widest uppercase text-muted-foreground">
          {phaseLabels[phase]}
        </h2>
        <p className="text-xs text-muted-foreground/60">
          Cycle {currentCycle} of {totalCycles}
        </p>
      </div>

      {/* Mərkəz: Bizim Ağıllı Halqamız */}
      <TimerRing
        secondsLeft={secondsLeft}
        totalSeconds={totalSecondsForPhase}
        displayTime={formatTime(secondsLeft)}
      />

      {/* Alt hissə: Minimalist İdarəetmə Düymələri (Brutalist-Minimalism) */}
      <div className="flex items-center gap-3">
        {status !== "running" ? (
          <Button 
            onClick={start} 
            className="px-6 font-normal tracking-wide transition-all rounded-sm bg-primary text-primary-foreground hover:opacity-90"
          >
            Start
          </Button>
        ) : (
          <Button 
            onClick={pause} 
            variant="secondary"
            className="px-6 font-normal tracking-wide transition-all rounded-sm"
          >
            Pause
          </Button>
        )}

        {status !== "idle" && (
          <Button 
            onClick={reset} 
            variant="outline" 
            className="px-4 font-normal tracking-wide transition-all rounded-sm border-border text-muted-foreground hover:text-foreground"
          >
            Reset
          </Button>
        )}

        <Button 
          onClick={skip} 
          variant="ghost" 
          className="px-4 font-normal tracking-wide transition-all rounded-sm text-muted-foreground/60 hover:text-foreground"
        >
          Skip
        </Button>
      </div>
    </div>
  );
};
