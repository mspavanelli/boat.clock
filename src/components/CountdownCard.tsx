import { StatusBadge } from './StatusBadge';
import type { WorkStatus } from '../utils/time';
import { formatDurationDigital } from '../utils/time';

type CountdownCardProps = {
  status: WorkStatus;
  message: string;
  onNewMessage: () => void;
};

export function CountdownCard({ status, message, onNewMessage }: CountdownCardProps) {
  const remaining = status.phase === 'working' ? status.remaining : null;
  const isWorking = Boolean(remaining);
  const mainLabel = remaining ? formatDurationDigital(remaining) : 'Liberdade!';
  const milestone = status.nextMilestone.toUpperCase();

  return (
    <main className="boat-card">
      <header className="boat-card__header">
        <h1>BoatClock</h1>
        <p>Contagem oficial para a liberdade</p>
      </header>

      <div className="boat-card__badge">
        <StatusBadge phase={status.phase} mode={status.mode} />
      </div>

      <section className="boat-card__countdown">
        <p className={isWorking ? 'boat-card__countdown-value is-digital' : 'boat-card__countdown-value'}>
          {mainLabel}
        </p>
      </section>

      <section className="boat-card__milestone">
        <MilestoneIcon />
        <p>{milestone}</p>
      </section>

      <blockquote className="boat-card__quote">
        "{message}"
      </blockquote>

      <button
        className="boat-card__button"
        type="button"
        onClick={onNewMessage}
        aria-label="Outra frase de sobrevivência"
      >
        <span>
          Outra frase de
          <br />
          sobrevivência
        </span>
        <RefreshIcon />
      </button>
    </main>
  );
}

function MilestoneIcon() {
  return (
    <svg
      className="boat-card__milestone-icon"
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 14V3.5A1.5 1.5 0 0 1 6.5 2h3A1.5 1.5 0 0 1 11 3.5V14"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 14h9M7 6h.01M7 9h.01"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg
      className="boat-card__refresh-icon"
      width="12"
      height="12"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12.5 5.25A5 5 0 1 0 13 8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 2.5v2.75H9.75"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
