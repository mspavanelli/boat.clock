import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { CountdownCard } from './components/CountdownCard';
import { formatDurationHoursMinutes, getWorkStatus } from './utils/time';
import { getMessage, getSurvivalMessage } from './utils/messages';

const confettiPieces = Array.from({ length: 56 }, (_, index) => {
  const colors = ['#474dc5', '#d0d0fe', '#5a5b82', '#f2c94c', '#eb5757', '#27ae60'];

  return {
    color: colors[index % colors.length],
    delay: `${(index % 14) * -0.22}s`,
    drift: `${((index * 37) % 140) - 70}px`,
    duration: `${3.8 + (index % 7) * 0.22}s`,
    left: `${(index * 19) % 100}%`,
    rotate: `${(index * 47) % 360}deg`,
    size: `${6 + (index % 4) * 2}px`,
  };
});

function App() {
  const [now, setNow] = useState(() => new Date());
  const [customMessage, setCustomMessage] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const status = useMemo(() => getWorkStatus(now), [now]);
  const defaultMessage = useMemo(() => {
    const formattedTime = status.remaining ? formatDurationHoursMinutes(status.remaining) : undefined;
    return getMessage(status.phase, status.mode, formattedTime);
  }, [status.mode, status.phase, status.remaining?.hours, status.remaining?.minutes]);

  const message = customMessage ?? defaultMessage;

  useEffect(() => {
    setCustomMessage(null);
  }, [status.phase, status.mode]);

  return (
    <div className="app-shell">
      {status.phase !== 'working' ? <Confetti /> : null}
      <CountdownCard
        status={status}
        message={message}
        onNewMessage={() => setCustomMessage(getSurvivalMessage())}
      />
    </div>
  );
}

function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {confettiPieces.map((piece, index) => (
        <span
          className="confetti__piece"
          key={index}
          style={
            {
              '--confetti-color': piece.color,
              '--confetti-delay': piece.delay,
              '--confetti-drift': piece.drift,
              '--confetti-duration': piece.duration,
              '--confetti-left': piece.left,
              '--confetti-rotate': piece.rotate,
              '--confetti-size': piece.size,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export default App;
