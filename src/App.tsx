import { TimerContainer } from "../features/timer/components/TimerContainer";
import { SessionHistory } from "../features/timer/components/SessionHistory";
import { ProjectTagSelect } from "../features/timer/components/ProjectTagSelect";
import { SettingsDashboard } from "../features/timer/components/SettingsDashboard";
import { useTimerStore } from "../store/useTimerStore";
function App() {
  const { phase } = useTimerStore();

  // Fazalara görə çox zərif, minimalist fon rəngləri təyin edirik
  const getPhaseBg = () => {
    switch (phase) {
      case "short_break":
        return "bg-emerald-50/30 dark:bg-emerald-950/10"; // Qısa fasilədə sakitləşdirici yaşıl çalar
      case "long_break":
        return "bg-blue-50/30 dark:bg-blue-950/10";   // Uzun fasilədə dərin mavi çalar
      default:
        return "bg-background"; // Fokuslanma rejimində standart təmiz fon
    }
  };

  return (
    <main className={`flex flex-col items-center justify-center min-h-screen font-sans text-foreground selection:bg-primary selection:text-primary-foreground transition-colors duration-700 ease-in-out ${getPhaseBg()}`}>
      <div className="w-full max-w-md p-4 mx-auto space-y-6 py-12">
        
        {/* 1. Layihə Seçim Paneli */}
        <ProjectTagSelect />

        {/* 2. Bizim Ana Saat Mexanizmimiz */}
        <TimerContainer />
        
        {/* 3. Tənzimləmələr Paneli */}
        <SettingsDashboard />
        
        {/* 4. Altındakı Tarixçə Paneli */}
        <SessionHistory />
      </div>
    </main>
  );
}

export default App;