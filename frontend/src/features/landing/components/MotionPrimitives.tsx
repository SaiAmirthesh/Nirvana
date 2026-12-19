import React, { createContext, useContext } from 'react';
import { motion, type Variants } from 'framer-motion';

interface LandingScrollContextValue {
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
}

const LandingScrollContext = createContext<LandingScrollContextValue | null>(null);

export const LandingScrollProvider: React.FC<{
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
}> = ({ scrollContainerRef, children }) => (
  <LandingScrollContext.Provider value={{ scrollContainerRef }}>
    {children}
  </LandingScrollContext.Provider>
);

export const useLandingScroll = () => {
  const ctx = useContext(LandingScrollContext);
  return ctx?.scrollContainerRef;
};

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale';
  distance?: number;
}

export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 28,
}) => {
  const scrollRoot = useLandingScroll();

  const initialOffset =
    direction === 'up'
      ? { y: distance, x: 0, scale: 1 }
      : direction === 'down'
        ? { y: -distance, x: 0, scale: 1 }
        : direction === 'left'
          ? { x: distance, y: 0, scale: 1 }
          : direction === 'right'
            ? { x: -distance, y: 0, scale: 1 }
            : { x: 0, y: 0, scale: 0.94 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ root: scrollRoot, once: false, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.12,
    },
  },
};

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: EASE_OUT_EXPO },
  },
};

export const StaggerGroup: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const scrollRoot = useLandingScroll();

  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ root: scrollRoot, once: false, amount: 0.2 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <motion.div variants={staggerItemVariants} className={className}>
    {children}
  </motion.div>
);

interface HudFrameProps {
  title: string;
  badge: string;
  accent?: 'sky' | 'emerald' | 'rose' | 'amber';
  children: React.ReactNode;
  className?: string;
}

const ACCENT_STYLES = {
  sky: {
    dot: 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]',
    title: 'text-sky-400',
    glow: 'from-sky-500/10 via-transparent to-emerald-500/5',
    corner: 'border-sky-500/40',
  },
  emerald: {
    dot: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]',
    title: 'text-emerald-400',
    glow: 'from-emerald-500/10 via-transparent to-sky-500/5',
    corner: 'border-emerald-500/40',
  },
  rose: {
    dot: 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.8)]',
    title: 'text-rose-400',
    glow: 'from-rose-500/10 via-transparent to-sky-500/5',
    corner: 'border-rose-500/40',
  },
  amber: {
    dot: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]',
    title: 'text-amber-400',
    glow: 'from-amber-500/10 via-transparent to-sky-500/5',
    corner: 'border-amber-500/40',
  },
};

export const HudFrame: React.FC<HudFrameProps> = ({
  title,
  badge,
  accent = 'sky',
  children,
  className = '',
}) => {
  const styles = ACCENT_STYLES[accent];

  return (
    <div
      className={`relative w-full max-w-xl rounded-2xl bg-zinc-950/85 backdrop-blur-xl border border-zinc-800/80 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.85)] overflow-hidden ${className}`}
    >
      {/* Subtle top-left / bottom-right ambient gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${styles.glow} pointer-events-none`} />

      {/* Corner tactical reticles */}
      <span className={`absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 rounded-tl-2xl ${styles.corner} pointer-events-none`} />
      <span className={`absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 rounded-tr-2xl ${styles.corner} pointer-events-none`} />
      <span className={`absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 rounded-bl-2xl ${styles.corner} pointer-events-none`} />
      <span className={`absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 rounded-br-2xl ${styles.corner} pointer-events-none`} />

      {/* Header bar */}
      <div className="relative z-10 flex items-center justify-between px-4 py-2.5 border-b border-zinc-800/70 bg-zinc-900/40">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full animate-pulse ${styles.dot}`} />
          <span className={`text-[11px] font-mono font-bold tracking-wider uppercase ${styles.title}`}>
            {title}
          </span>
        </div>
        <span className="text-[10px] font-mono text-zinc-400 bg-zinc-900/90 border border-zinc-800 px-2 py-0.5 rounded">
          {badge}
        </span>
      </div>

      {/* Body */}
      <div className="relative z-10 p-4">{children}</div>
    </div>
  );
};
