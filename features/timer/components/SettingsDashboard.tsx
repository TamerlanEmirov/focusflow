import { useSessionStore } from "../../../store/useSessionStore";
import { useTimerStore } from "../../../store/useTimerStore";
import { Input } from "../../../src/components/ui/input";
import { Label } from "../../../src/components/ui/label";

export const SettingsDashboard = () => {
  const { settings, updateSettings } = useSessionStore();
  const { status, applySettings } = useTimerStore();

  // Taymer işləyirsə, vaxt parametrlərinin dəyişdirilməsini bloklayırıq ki, crash olmasın
  const isTimerActive = status === "running" || status === "paused";

const handleChange = (key: keyof typeof settings, value: any) => {
  // 1. Yeni bütöv settings obyektini yaradırıq
  const updatedSettings = {
    ...settings,
    [key]: value,
  };

  // 2. Qlobal store-u yeniləyirik
  updateSettings(updatedSettings);

  // 3. Əgər taymer aktiv deyilsə və dəyişən fokus müddətidirsə, saatı da anında yeniləyirik
  if (key === "focusDuration" && !isTimerActive && value > 0) {
    applySettings({
      focusDuration: Number(value),
      cyclesBeforeLongBreak: settings.cyclesBeforeLongBreak,
    });
  }
};

  return (
    <div className="w-full max-w-md p-6 mx-auto mt-6 space-y-6 border rounded-sm bg-card border-border/40 animate-fade-in">
      <div className="border-b border-border/40 pb-3">
        <h3 className="text-sm font-medium tracking-wide text-foreground">Timer Settings</h3>
        <p className="text-xs text-muted-foreground">Customize your focus cycles</p>
      </div>

      {/* Rəqəmsal Girişlər (Fokus və Fasilə Müddətləri) */}
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="focus" className="text-[11px] text-muted-foreground/80">Focus (m)</Label>
          <Input
            id="focus"
            type="number"
            disabled={isTimerActive}
            min={1}
            max={180}
            value={settings.focusDuration}
            onChange={(e) => handleChange("focusDuration", e.target.value === "" ? "" : Number(e.target.value))}            className="h-8 text-xs rounded-sm bg-muted/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="short" className="text-[11px] text-muted-foreground/80">Short (m)</Label>
          <Input
            id="short"
            type="number"
            disabled={isTimerActive}
            min={1}
            max={60}
            value={settings.shortBreakDuration}
            onChange={(e) => handleChange("shortBreakDuration", e.target.value === "" ? "" : Number(e.target.value))}            className="h-8 text-xs rounded-sm bg-muted/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="long" className="text-[11px] text-muted-foreground/80">Long (m)</Label>
          <Input
            id="long"
            type="number"
            disabled={isTimerActive}
            min={1}
            max={60}
            value={settings.longBreakDuration}
            onChange={(e) => handleChange("longBreakDuration", e.target.value === "" ? "" : Number(e.target.value))}            className="h-8 text-xs rounded-sm bg-muted/20"
          />
        </div>
      </div>

      {/* Avtomatik Keçid Tənzimləmələri */}
      <div className="space-y-3 pt-2 border-t border-border/20">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label className="text-xs text-foreground font-normal">Auto-start Breaks</Label>
            <p className="text-[10px] text-muted-foreground/60">Start break right after focus ends</p>
          </div>
          <input
            type="checkbox"
            checked={settings.autoStartBreaks}
            onChange={(e) => handleChange("autoStartBreaks", e.target.checked)}
            className="w-4 h-4 rounded border-border accent-primary"
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label className="text-xs text-foreground font-normal">Auto-start Focus</Label>
            <p className="text-[10px] text-muted-foreground/60">Start next cycle automatically</p>
          </div>
          <input
            type="checkbox"
            checked={settings.autoStartFocus}
            onChange={(e) => handleChange("autoStartFocus", e.target.checked)}
            className="w-4 h-4 rounded border-border accent-primary"
          />
        </div>
      </div>

      {isTimerActive && (
        <p className="text-[10px] italic text-center text-amber-500/70 bg-amber-500/5 py-1.5 rounded-sm border border-amber-500/10">
          Settings are locked while the timer is running or paused.
        </p>
      )}
    </div>
  );
};