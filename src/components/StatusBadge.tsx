import type { DayPhase, WorkMode } from '../utils/time';

type StatusBadgeProps = {
  phase: DayPhase;
  mode: WorkMode;
};

export function StatusBadge({ phase, mode }: StatusBadgeProps) {
  const label = getBadgeLabel(phase, mode);

  return (
    <span className="status-badge">
      <span className="status-badge__dot" />
      {label}
    </span>
  );
}

function getBadgeLabel(phase: DayPhase, mode: WorkMode): string {
  if (phase !== 'working') return 'Liberdade • fora do expediente';
  if (mode === 'presencial') return 'Presencial • modo coragem';
  return 'Remoto • modo pantufa';
}
