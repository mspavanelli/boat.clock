import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { CountdownCard } from "./components/CountdownCard";
import background11h from "./assets/bg-11h.png";
import background14h from "./assets/bg-14h.png";
import background17h from "./assets/bg-17h.png";
import background8h from "./assets/bg-8h.png";
import backgroundLiberdade from "./assets/bg-liberdade.png";
import backgroundNoturno from "./assets/bg-noturno.png";
import { formatDurationHoursMinutes, getWorkStatus } from "./utils/time";
import { getMessage } from "./utils/messages";

function App() {
  const [now, setNow] = useState(() => new Date("2023-06-21T08:00:00"));
  const [messageKey, setMessageKey] = useState(() => Math.random());
  const hasMounted = useRef(false);

  useEffect(() => {
    const timer = window.setInterval(
      () => setNow(new Date("2023-06-21T17:41:00")),
      1000,
    );
    return () => window.clearInterval(timer);
  }, []);

  const status = useMemo(() => getWorkStatus(now), [now]);
  const defaultMessage = useMemo(() => {
    const formattedTime = status.remaining
      ? formatDurationHoursMinutes(status.remaining)
      : undefined;
    return getMessage(status.phase, status.mode, formattedTime, messageKey);
  }, [
    messageKey,
    status.mode,
    status.phase,
    status.remaining?.hours,
    status.remaining?.minutes,
  ]);
  const backgroundImage = useMemo(
    () => getBackgroundImage(now, status.phase),
    [now, status.phase],
  );

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    setMessageKey(Math.random());
  }, [status.phase, status.mode]);

  return (
    <div
      className="app-shell"
      style={{ "--app-background": `url(${backgroundImage})` } as CSSProperties}
    >
      <CountdownCard status={status} message={defaultMessage} />
    </div>
  );
}

function getBackgroundImage(
  date: Date,
  phase: ReturnType<typeof getWorkStatus>["phase"],
): string {
  const hour = date.getHours();

  if (hour < 6 || hour >= 20) return backgroundNoturno;
  if (phase === "weekend" || phase === "after-work") return backgroundLiberdade;
  if (hour < 11) return background8h;
  if (hour < 14) return background11h;
  if (hour < 17) return background14h;
  return background17h;
}

export default App;
