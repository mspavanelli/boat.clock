import { useEffect, useMemo, useState } from 'react';
import { CountdownCard } from './components/CountdownCard';
import { formatDurationHoursMinutes, getWorkStatus } from './utils/time';
import { getMessage, getSurvivalMessage } from './utils/messages';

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
      <CountdownCard
        status={status}
        message={message}
        onNewMessage={() => setCustomMessage(getSurvivalMessage())}
      />
    </div>
  );
}

export default App;
