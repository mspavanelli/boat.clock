import { useEffect, useMemo, useState } from 'react';
import { CountdownCard } from './components/CountdownCard';
import { formatDuration, getWorkStatus } from './utils/time';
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
    const formattedTime = status.remaining ? formatDuration(status.remaining) : undefined;
    return getMessage(status.phase, status.mode, formattedTime);
  }, [status.mode, status.phase, status.remaining?.days, status.remaining?.hours, status.remaining?.minutes]);

  const message = customMessage ?? defaultMessage;

  useEffect(() => {
    setCustomMessage(null);
  }, [status.phase, status.mode]);

  return (
    <div className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,#fecdd3,transparent_34%),linear-gradient(135deg,#fff7ed_0%,#ffe4e6_42%,#dbeafe_100%)] px-4 py-8 text-slate-900 sm:px-6">
      <div className="pointer-events-none fixed left-8 top-10 text-5xl opacity-80 animate-floaty">🌸</div>
      <div className="pointer-events-none fixed bottom-10 right-8 text-5xl opacity-80 animate-floaty [animation-delay:1.2s]">
        ☕
      </div>
      <div className="pointer-events-none fixed right-[18%] top-[18%] text-4xl opacity-70 animate-floaty [animation-delay:2s]">
        ✨
      </div>

      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-5xl items-center justify-center">
        <CountdownCard
          status={status}
          message={message}
          onNewMessage={() => setCustomMessage(getSurvivalMessage())}
        />
      </div>
    </div>
  );
}

export default App;
