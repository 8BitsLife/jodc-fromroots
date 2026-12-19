import { useEffect, useState } from "react";
import { LIVE_EVENT } from "../data/site";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** "13d 2h", "2h 40m", "9m" — coarse on purpose, so it reads at a glance. */
function format(left: number) {
  if (left >= DAY) return `${Math.floor(left / DAY)}d ${Math.floor((left % DAY) / HOUR)}h`;
  if (left >= HOUR) return `${Math.floor(left / HOUR)}h ${Math.floor((left % HOUR) / MINUTE)}m`;
  return `${Math.max(1, Math.floor(left / MINUTE))}m`;
}

/**
 * The event in `LIVE_EVENT` while it is still running, with a ticking
 * countdown — or null once the deadline passes, so every trace of it leaves
 * the site without anyone having to deploy.
 */
export function useLiveEvent() {
  const until = new Date(LIVE_EVENT.until).getTime();
  const [left, setLeft] = useState(() => until - Date.now());

  useEffect(() => {
    if (left <= 0) return;
    const id = window.setInterval(() => setLeft(until - Date.now()), MINUTE);
    return () => window.clearInterval(id);
  }, [until, left]);

  if (left <= 0) return null;
  return { ...LIVE_EVENT, countdown: format(left) };
}
