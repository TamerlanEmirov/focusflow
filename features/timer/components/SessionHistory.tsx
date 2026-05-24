import { useSessionStore } from "../../../store/useSessionStore";

export const SessionHistory = () => {
  // Store-dan tamamlanmış seansları və bu günün sayını çəkirik
  const { sessions, getTodayCount, clearHistory } = useSessionStore();
  const todayCount = getTodayCount();

  return (
    <div className="w-full max-w-md p-6 mx-auto mt-8 space-y-6 border rounded-sm bg-card border-border/40 animate-fade-in">
      {/* Üst Başlıq: Bu günün qısa statistikası */}
      <div className="flex items-center justify-between border-b border-border/40 pb-4">
        <div>
          <h3 className="text-sm font-medium tracking-wide text-foreground">Analytics</h3>
          <p className="text-xs text-muted-foreground">Today's completed sessions</p>
        </div>
        <span className="text-3xl font-light tracking-tight tabular-nums text-primary">
          {todayCount}
        </span>
      </div>

      {/* Seansların Siyahısı */}
      <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
        {sessions.length === 0 ? (
          <p className="text-xs italic text-center text-muted-foreground/60 py-4">
            No sessions recorded yet. Start focusing!
          </p>
        ) : (
          // Ən son bitən seansı ən üstdə göstərmək üçün massivi tərsinə çeviririk
          [...sessions].reverse().map((session) => (
            <div 
              key={session.id} 
              className="flex items-center justify-between p-3 rounded-sm bg-muted/30 border border-border/20 text-xs"
            >
              <div className="space-y-0.5">
                <span className="font-medium capitalize text-foreground">
                  {session.phase.replace("_", " ")}
                </span>
                <div className="flex items-center gap-2 text-muted-foreground/60">
                  <span>{new Date(session.completedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  {session.projectTag && (
                    <span className="px-1.5 py-0.5 bg-primary/10 text-primary rounded-2xs text-[10px]">
                      {session.projectTag}
                    </span>
                  )}
                </div>
              </div>
              <span className="text-muted-foreground font-mono">
                +{Math.round(session.durationSeconds / 60)}m
              </span>
            </div>
          ))
        )}
      </div>

      {/* Tarixçəni təmizləmə düyməsi */}
      {sessions.length > 0 && (
        <div className="flex justify-end pt-2 border-t border-border/20">
          <button
            onClick={clearHistory}
            className="text-[11px] text-muted-foreground/50 hover:text-destructive transition-colors"
          >
            Clear History
          </button>
        </div>
      )}
    </div>
  );
};