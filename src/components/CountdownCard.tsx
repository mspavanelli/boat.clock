import { StatusBadge } from './StatusBadge';
import type { WorkStatus } from '../utils/time';
import { formatDuration } from '../utils/time';

type CountdownCardProps = {
  status: WorkStatus;
  message: string;
  onNewMessage: () => void;
};

export function CountdownCard({ status, message, onNewMessage }: CountdownCardProps) {
  const countdown = status.remaining ? formatDuration(status.remaining) : '00h 00min 00s';
  const headline = getHeadline(status);

  return (
    <main className="relative z-10 w-full max-w-2xl rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-2xl shadow-rose-200/40 backdrop-blur-xl sm:p-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-500">
            Contador da Liberdade
          </p>
          <h1 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">{headline}</h1>
        </div>
        <StatusBadge phase={status.phase} mode={status.mode} />
      </div>

      <section className="rounded-[1.5rem] bg-gradient-to-br from-rose-50 via-white to-sky-50 p-5 text-center shadow-inner sm:p-7">
        <p className="text-sm font-semibold text-slate-500">{status.targetLabel}</p>
        <div className="my-4 font-mono text-4xl font-black text-slate-950 sm:text-6xl">
          {countdown}
        </div>
        <p className="mx-auto max-w-xl text-lg font-medium leading-relaxed text-slate-700">
          {message}
        </p>
      </section>

      <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
        <div className="rounded-2xl bg-slate-950 px-4 py-3 text-white shadow-lg shadow-slate-300/40">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-200">
            Próximo marco
          </p>
          <p className="mt-1 text-base font-bold">{status.nextMilestone}</p>
        </div>

        <button
          className="rounded-2xl bg-rose-500 px-5 py-3 text-sm font-black text-white shadow-lg shadow-rose-300/60 transition hover:-translate-y-0.5 hover:bg-rose-600 focus:outline-none focus:ring-4 focus:ring-rose-200 active:translate-y-0"
          type="button"
          onClick={onNewMessage}
        >
          me dá uma frase de sobrevivência
        </button>
      </div>
    </main>
  );
}

function getHeadline(status: WorkStatus): string {
  if (status.phase === 'weekend') return 'Folga oficial detectada';
  if (status.phase === 'before-work') return 'Ainda não começou';
  if (status.phase === 'after-work') return 'Liberdade cantou';
  if (status.mode === 'presencial') return 'Coragem presencial em curso';
  return 'Pantufa produtiva em curso';
}
