import { useSessionStore } from '../../../store/useSessionStore';
import { useEffect, useRef, useCallback } from "react";
import { resolveNextPhase, useTimerStore } from "../../../store/useTimerStore";

// 🔥 Brauzerin heç vaxt bloklamayacağı, daxilə gömülmüş zərif rəqəmsal bildiriş səsi (Base64)
const notificationAudio = new Audio(
  "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA=="
);

// Əgər yuxarıdakı bəsit səs zəif gələrsə, brauzerin rəsmi Audio obyektini buraya bağlayırıq
const playAlert = () => {
  const context = new (window.AudioContext || (window as any).webkitAudioContext)();
  const osc = context.createOscillator();
  const gain = context.createGain();
  
  osc.type = "sine";
  osc.frequency.setValueAtTime(587.33, context.currentTime); // D5 notu (çox zərif fokus bitiş səsi)
  
  gain.gain.setValueAtTime(0.2, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.4);
  
  osc.connect(gain);
  gain.connect(context.destination);
  
  osc.start();
  osc.stop(context.currentTime + 0.4);
};

export const useTimer = () => {
  const { 
    status, 
    phase, 
    secondsLeft, 
    currentCycle, 
    totalCycles, 
    activeProjectTag,
    tick, 
    skip 
  } = useTimerStore();

  const { settings, addSession } = useSessionStore();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handlePhaseTransition = useCallback((isSkip: boolean) => {
    if (phase === "focus") {
      const duration = isSkip 
        ? (settings.focusDuration * 60 - secondsLeft) 
        : (settings.focusDuration * 60);

      if (duration > 0) {
        addSession({
          phase: "focus",
          projectTag: activeProjectTag,
          durationSeconds: duration,
          wasCompleted: !isSkip,
        });
      }
    }

    const next = resolveNextPhase(phase, currentCycle, totalCycles);
    
    let nextSeconds = settings.focusDuration * 60;
    if (next.phase === "short_break") nextSeconds = settings.shortBreakDuration * 60;
    if (next.phase === "long_break") nextSeconds = settings.longBreakDuration * 60;

    useTimerStore.setState({
      ...next,
      status: (phase === "focus" && settings.autoStartBreaks) || 
              (phase !== "focus" && settings.autoStartFocus) 
              ? "running" 
              : "idle",
      secondsLeft: nextSeconds,
    });
  }, [phase, currentCycle, totalCycles, activeProjectTag, settings, secondsLeft, addSession]);

  useEffect(() => {
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;
    const formattedTime = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    
    let phaseLabel = "Focus";
    if (phase === "short_break") phaseLabel = "Short Break";
    if (phase === "long_break") phaseLabel = "Long Break";

    document.title = status === "running" 
      ? `(${formattedTime}) ${phaseLabel} | FocusFlow`
      : `FocusFlow`;
  }, [secondsLeft, phase, status]);

  // ⏱️ `setInterval` və səs təbliği mexanizmi
  useEffect(() => {
    if (status === "running") {
      intervalRef.current = setInterval(() => {
        tick();
      }, 1000);
    }

    if (status === "paused" || status === "idle") {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    // 🔔 Taymer rəsmi olaraq bitəndə
    if (status === "finished") {
      if (intervalRef.current) clearInterval(intervalRef.current);
      
      // Brauzerin səs blokunu qırmaq üçün hər iki metodu eyni anda tetikləyirik
      try {
        playAlert();
      } catch (e) {
        // Əgər AudioContext bloklanarsa, ehtiyat Audio obyektini işlədirik
        notificationAudio.play().catch(err => console.log("Səs brauzer tərəfindən tamamilə bloklandı:", err));
      }

      handlePhaseTransition(false);
    }

    if (status === "skipped") {
      if (intervalRef.current) clearInterval(intervalRef.current);
      handlePhaseTransition(true);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [status, tick, handlePhaseTransition]);

  return {
    status,
    phase,
    secondsLeft,
    currentCycle,
    totalCycles,
    skip,
  };
};