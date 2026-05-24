import { Button } from "../../../src/components/ui/button";
import { useTimerStore } from "../../../store/useTimerStore";

// Sənin aktiv inkişaf etdirdiyin real layihələrin siyahısı
const AVAILABLE_PROJECTS = [
  { id: "protrack", label: "Protrack", color: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
  { id: "restoran-sistem", label: "Restoran Sistem", color: "bg-amber-500/10 text-amber-500 border-amber-500/20" },
  { id: "circuit-theory", label: "Circuit Theory", color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" },
];

export const ProjectTagSelect = () => {
  const { activeProjectTag, setTag, status } = useTimerStore();

  // Taymer işlək vəziyyətdədirsə, istifadəçinin fokusunu dağıtmamaq üçün layihə dəyişdirilməsini bağlayırıq
  const isTimerRunning = status === "running";

  return (
    <div className="w-full max-w-md mx-auto space-y-2 animate-fade-in">
      <p className="text-[11px] font-medium tracking-wider uppercase text-muted-foreground/60 text-center">
        Select Active Project
      </p>
      
      <div className="flex flex-wrap items-center justify-center gap-2">
        {/* "Heç biri" düyməsi (bütün etiketləri təmizləmək üçün) */}
        <Button
          variant={activeProjectTag === null ? "default" : "outline"}
          disabled={isTimerRunning}
          onClick={() => setTag(null)}
          className="h-7 px-3 text-xs font-normal rounded-sm transition-all"
        >
          General Focus
        </Button>

        {/* Real Layihə Düymələri */}
        {AVAILABLE_PROJECTS.map((project) => {
          const isSelected = activeProjectTag === project.id;
          
          return (
            <Button
              key={project.id}
              disabled={isTimerRunning}
              variant={isSelected ? "default" : "outline"}
              onClick={() => setTag(project.id)}
              className={`h-7 px-3 text-xs font-normal rounded-sm transition-all ${
                isSelected && !isTimerRunning ? "ring-1 ring-primary ring-offset-1 bg-primary text-primary-foreground" : ""
              }`}
            >
              {project.label}
            </Button>
          );
        })}
      </div>

      {isTimerRunning && activeProjectTag && (
        <p className="text-[10px] italic text-muted-foreground/40 text-center animate-pulse">
          Project locked while timer is active
        </p>
      )}
    </div>
  );
};