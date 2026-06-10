export const WORK_START_HOUR = 8;
export const WORK_START_MINUTE = 0;
export const WORK_END_HOUR = 17;
export const WORK_END_MINUTE = 40;

export type WorkMode = 'presencial' | 'home-office' | 'folga';
export type DayPhase = 'before-work' | 'working' | 'after-work' | 'weekend';

export type TimeParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
};

export type WorkStatus = {
  now: Date;
  mode: WorkMode;
  phase: DayPhase;
  target: Date | null;
  targetLabel: string;
  nextWorkStart: Date;
  nextWorkMode: Exclude<WorkMode, 'folga'>;
  nextMilestone: string;
  remaining: TimeParts | null;
};

const dayNames = [
  'domingo',
  'segunda',
  'terça',
  'quarta',
  'quinta',
  'sexta',
  'sábado',
] as const;

export function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}

export function isOfficeDay(date: Date): boolean {
  const day = date.getDay();
  return day === 2 || day === 3;
}

export function isHomeOfficeDay(date: Date): boolean {
  const day = date.getDay();
  return day === 1 || day === 4 || day === 5;
}

export function getWorkMode(date: Date): WorkMode {
  if (isWeekend(date)) return 'folga';
  if (isOfficeDay(date)) return 'presencial';
  return 'home-office';
}

export function startOfWork(date: Date): Date {
  const result = new Date(date);
  result.setHours(WORK_START_HOUR, WORK_START_MINUTE, 0, 0);
  return result;
}

export function endOfWork(date: Date): Date {
  const result = new Date(date);
  result.setHours(WORK_END_HOUR, WORK_END_MINUTE, 0, 0);
  return result;
}

export function isWorkingTime(date: Date): boolean {
  if (isWeekend(date)) return false;
  return date >= startOfWork(date) && date < endOfWork(date);
}

export function getDayPhase(date: Date): DayPhase {
  if (isWeekend(date)) return 'weekend';
  if (date < startOfWork(date)) return 'before-work';
  if (date < endOfWork(date)) return 'working';
  return 'after-work';
}

export function getNextWorkStart(from: Date): Date {
  const candidate = new Date(from);

  if (!isWeekend(candidate) && candidate < startOfWork(candidate)) {
    return startOfWork(candidate);
  }

  candidate.setDate(candidate.getDate() + 1);
  candidate.setHours(WORK_START_HOUR, WORK_START_MINUTE, 0, 0);

  while (isWeekend(candidate)) {
    candidate.setDate(candidate.getDate() + 1);
  }

  return candidate;
}

export function diffToParts(from: Date, to: Date): TimeParts {
  const totalMs = Math.max(0, to.getTime() - from.getTime());
  const totalSeconds = Math.floor(totalMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, totalMs };
}

export function formatClock(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatDay(date: Date): string {
  return dayNames[date.getDay()];
}

export function formatDuration(parts: TimeParts): string {
  const chunks = [
    parts.days > 0 ? `${parts.days}d` : '',
    `${String(parts.hours).padStart(2, '0')}h`,
    `${String(parts.minutes).padStart(2, '0')}min`,
    `${String(parts.seconds).padStart(2, '0')}s`,
  ].filter(Boolean);

  return chunks.join(' ');
}

export function formatDurationHoursMinutes(parts: TimeParts): string {
  const totalMinutes = Math.ceil(parts.totalMs / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}min`;
}

export function formatDurationDigital(parts: TimeParts): string {
  return [
    String(parts.hours).padStart(2, '0'),
    String(parts.minutes).padStart(2, '0'),
    String(parts.seconds).padStart(2, '0'),
  ].join(':');
}

export function getWorkStatus(now: Date): WorkStatus {
  const mode = getWorkMode(now);
  const phase = getDayPhase(now);
  const nextWorkStart = getNextWorkStart(now);
  const nextWorkMode = getWorkMode(nextWorkStart) as Exclude<WorkMode, 'folga'>;

  const target = phase === 'working' ? endOfWork(now) : null;

  const nextMilestone =
    phase === 'working'
      ? `Saída às ${formatClock(endOfWork(now))}`
      : `Próximo expediente: ${formatDay(nextWorkStart)} às ${formatClock(nextWorkStart)}`;

  const targetLabel =
    phase === 'working'
      ? `Saída às ${formatClock(endOfWork(now))}`
      : 'Liberdade fora do expediente';

  return {
    now,
    mode,
    phase,
    target,
    targetLabel,
    nextWorkStart,
    nextWorkMode,
    nextMilestone,
    remaining: target ? diffToParts(now, target) : null,
  };
}
