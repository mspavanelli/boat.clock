import type { DayPhase, WorkMode } from '../utils/time';

type StatusBadgeProps = {
  phase: DayPhase;
  mode: WorkMode;
};

export function StatusBadge({ phase, mode }: StatusBadgeProps) {
  const label = getBadgeLabel(phase, mode);

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur">
      <span className="h-2.5 w-2.5 animate-pulseSoft rounded-full bg-emerald-400" />
      {label}
    </span>
  );
}

function getBadgeLabel(phase: DayPhase, mode: WorkMode): string {
  if (phase === 'weekend') return 'Liberdade plena';
  if (phase !== 'working') return 'Liberdade provisória';
  if (mode === 'presencial') return 'Presencial: modo coragem';
  return 'Home office: prisão com pantufa';
}
