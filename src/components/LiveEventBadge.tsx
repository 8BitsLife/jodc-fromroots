import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLiveEvent } from "../hooks/useLiveEvent";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * The corner marker: a glass pill with a light running around its rim, there
 * on every page for as long as something is actually running so nobody has to
 * go looking for it. It says what is on and how long is left, and leaves on
 * its own when the clock runs out. Phones get the short name; the link label
 * is the full sentence either way.
 */
export function LiveEventBadge() {
  const event = useLiveEvent();
  if (!event) return null;

  return (
    <motion.a
      href={event.href}
      target="_blank"
      rel="noreferrer noopener"
      initial={{ opacity: 0, y: 14, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1, duration: 0.6, ease }}
      aria-label={`${event.name} is on — ${event.deadline.toLowerCase()} in ${event.countdown}. Opens in a new tab.`}
      className="group fixed bottom-3 right-3 z-[70] rounded-full sm:bottom-5 sm:right-5"
    >
      {/* Bloom, outside the clipped rim so it can spill onto the page. */}
      <span aria-hidden="true" className="rim-glow pointer-events-none transition-opacity duration-500 group-hover:opacity-90" />

      {/* The rim itself: a hairline frame that clips the travelling light. */}
      <span className="relative block overflow-hidden rounded-full bg-white/[0.12] p-[1.5px] shadow-[0_14px_44px_-16px_rgba(255,122,26,0.75)]">
        <span aria-hidden="true" className="rim-shine" />
        <span aria-hidden="true" className="rim-shine rim-shine--trail" />

        <span className="glass glass-nested relative flex items-center gap-2.5 rounded-full py-2 pl-3 pr-3.5 transition-colors duration-300 group-hover:bg-white/[0.04] sm:gap-3 sm:pl-3.5 sm:pr-4">
          <span aria-hidden="true" className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-flame opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-flame shadow-[0_0_10px_2px_rgba(255,122,26,0.65)]" />
          </span>

          <span aria-hidden="true" className="flex flex-col gap-0.5 leading-none">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-flame">Happening now</span>
            <span className="text-[13px] font-medium text-bone">
              <span className="sm:hidden">
                {event.shortName} <span className="text-ash">· {event.countdown} left</span>
              </span>
              <span className="hidden sm:inline">
                {event.name} <span className="text-ash">· {event.deadline.toLowerCase()} in {event.countdown}</span>
              </span>
            </span>
          </span>

          <ArrowUpRight
            size={15}
            aria-hidden="true"
            className="shrink-0 text-ash transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bone"
          />
        </span>
      </span>
    </motion.a>
  );
}
