import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const EventNow = createContext<number | null>(null);

export function EventClock({ children, initialNow }: { children: ReactNode; initialNow: number }) {
  const [now, setNow] = useState<number | null>(initialNow);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);
  return <EventNow.Provider value={now}>{children}</EventNow.Provider>;
}

export function useEventNow() {
  return useContext(EventNow);
}
