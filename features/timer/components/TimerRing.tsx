import React from "react";

interface TimerRingProps {
  secondsLeft: number;
  totalSeconds: number;
  displayTime: string; // "25:00" formatında hazır gələn yazı
}

export const TimerRing = React.memo(({ secondsLeft, totalSeconds, displayTime }: TimerRingProps) => {
  // SVG Halqasının riyazi hesablamaları
  const radius = 120;
  const circumference = 2 * Math.PI * radius; // Dairənin tam uzunluğu (2 * 3.14 * 120)
  
  // Qalan vaxta görə halqanın nə qədər rənglənəcəyini hesablayırıq
  const strokeDashoffset = totalSeconds > 0 
    ? circumference - (secondsLeft / totalSeconds) * circumference 
    : circumference;

  return (
    <div className="relative flex items-center justify-center w-72 h-72 animate-fade-in">
      {/* 1. Arxa fondakı zərif SVG Dairə mexanizmi */}
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 280 280">
        {/* Boş/Arxa fon halqası (Muted Border) */}
        <circle
          cx="140"
          cy="140"
          r={radius}
          className="stroke-muted/40 fill-none"
          strokeWidth="2"
        />
        {/* Canlı hərəkət edən irəliləyiş halqası (Primary Rəng) */}
        <circle
          cx="140"
          cy="140"
          r={radius}
          className="stroke-primary fill-none transition-all duration-300 ease-out"
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>

      {/* 2. Dairənin tam mərkəzində duran rəqəmsal saat (Organic Typography) */}
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-5xl font-light tracking-tight tabular-nums select-none text-foreground">
          {displayTime}
        </span>
      </div>
    </div>
  );
});

// Komponentə debug zamanı rahat tanınması üçün ad veririk
TimerRing.displayName = "TimerRing";