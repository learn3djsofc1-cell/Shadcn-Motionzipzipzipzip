import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

const BRAND = "#D9FF9A";

export function useMotionSafe() {
  const prefersReduced = useReducedMotion();
  return !prefersReduced;
}

export function AnimatedHexGrid({ className = "", opacity = 0.06 }: { className?: string; opacity?: number }) {
  const animate = useMotionSafe();
  return (
    <svg
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity }}
    >
      <defs>
        <pattern id="hexgrid-shared" width="56" height="100" patternUnits="userSpaceOnUse" patternTransform="scale(1.5)">
          <motion.path
            d="M28 0L56 16.7V50L28 66.7L0 50V16.7Z"
            fill="none"
            stroke={BRAND}
            strokeWidth="0.5"
            initial={{ pathLength: 0 }}
            animate={animate ? { pathLength: 1 } : { pathLength: 1 }}
            transition={animate ? { duration: 3, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" } : { duration: 0 }}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hexgrid-shared)" />
    </svg>
  );
}

export function FloatingOrb({
  className = "",
  delay = 0,
  size = 120,
}: {
  className?: string;
  delay?: number;
  size?: number;
}) {
  const animate = useMotionSafe();
  return (
    <motion.div
      className={`absolute rounded-full pointer-events-none ${className}`}
      style={{ width: size, height: size }}
      animate={
        animate
          ? { y: [0, -20, 0, 15, 0], x: [0, 10, 0, -10, 0], scale: [1, 1.05, 1, 0.97, 1] }
          : {}
      }
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay }}
    />
  );
}

export function AnimatedShieldIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  const animate = useMotionSafe();
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-[#D9FF9A] ${className}`}
    >
      <motion.path
        d="M24 4L6 12V22C6 33.1 13.7 43.5 24 46C34.3 43.5 42 33.1 42 22V12L24 4Z"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={animate ? { duration: 2, ease: "easeInOut" } : { duration: 0 }}
      />
      <motion.path
        d="M17 24L22 29L31 20"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={animate ? { duration: 0.8, delay: 1.5 } : { duration: 0 }}
      />
    </motion.svg>
  );
}

export function AnimatedCircuitLines({ className = "" }: { className?: string }) {
  const animate = useMotionSafe();
  const animProps = animate
    ? { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true } }
    : {};
  const scaleProps = animate
    ? { initial: { scale: 0 }, whileInView: { scale: 1 }, viewport: { once: true } }
    : {};

  return (
    <svg
      className={`absolute bottom-0 left-0 w-full h-32 opacity-[0.06] pointer-events-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <motion.line x1="0" y1="80" x2="100%" y2="80" stroke={BRAND} strokeWidth="1"
        {...animProps} transition={{ duration: 1.5, ease: "easeOut" }} />
      <motion.line x1="20%" y1="40" x2="80%" y2="40" stroke={BRAND} strokeWidth="0.5"
        {...animProps} transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }} />
      {["20%", "50%", "80%"].map((cx, i) => (
        <motion.circle key={cx} cx={cx} cy="80" r="4" fill={BRAND}
          {...scaleProps} transition={{ delay: 0.8 + i * 0.2 }} />
      ))}
      <motion.line x1="20%" y1="80" x2="20%" y2="40" stroke={BRAND} strokeWidth="0.5"
        {...animProps} transition={{ duration: 0.5, delay: 1.5 }} />
      <motion.line x1="80%" y1="80" x2="80%" y2="40" stroke={BRAND} strokeWidth="0.5"
        {...animProps} transition={{ duration: 0.5, delay: 1.7 }} />
    </svg>
  );
}

export function ParticleField({
  count = 24,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  const animate = useMotionSafe();
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        cx: `${5 + ((i * 37) % 90)}%`,
        cy: `${5 + ((i * 53) % 90)}%`,
        r: 1 + (i % 3),
        delay: (i * 0.3) % 4,
        dur: 4 + (i % 5),
      })),
    [count]
  );

  return (
    <svg className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} xmlns="http://www.w3.org/2000/svg">
      {particles.map((p) => (
        <motion.circle
          key={p.id}
          cx={p.cx}
          cy={p.cy}
          r={p.r}
          fill={BRAND}
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: [0, 0.4, 0], scale: [0.8, 1.2, 0.8] } : { opacity: 0.2 }}
          transition={animate ? { duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
        />
      ))}
    </svg>
  );
}

export function PulsingRing({
  size = 200,
  className = "",
  delay = 0,
}: {
  size?: number;
  className?: string;
  delay?: number;
}) {
  const animate = useMotionSafe();
  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg width="100%" height="100%" viewBox="0 0 200 200">
        <motion.circle
          cx="100" cy="100" r="80"
          fill="none" stroke={BRAND} strokeWidth="0.5"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={animate ? { scale: [0.8, 1, 0.8], opacity: [0, 0.3, 0] } : { opacity: 0.15 }}
          transition={animate ? { duration: 4, delay, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
        />
        <motion.circle
          cx="100" cy="100" r="60"
          fill="none" stroke={BRAND} strokeWidth="0.3"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={animate ? { scale: [0.9, 1.1, 0.9], opacity: [0, 0.2, 0] } : { opacity: 0.1 }}
          transition={animate ? { duration: 5, delay: delay + 0.5, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
        />
      </svg>
    </motion.div>
  );
}

export function DataFlowLines({ className = "" }: { className?: string }) {
  const animate = useMotionSafe();
  return (
    <svg className={`absolute inset-0 w-full h-full pointer-events-none opacity-[0.08] ${className}`} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
      {[20, 40, 60, 80].map((yPct, i) => (
        <motion.line
          key={yPct}
          x1="0" y1={`${yPct}%`} x2="100%" y2={`${yPct}%`}
          stroke={BRAND}
          strokeWidth="0.5"
          strokeDasharray="8 12"
          initial={{ pathLength: 0 }}
          animate={animate ? { pathLength: 1 } : { pathLength: 1 }}
          transition={animate ? { duration: 2, delay: i * 0.3, ease: "easeOut" } : { duration: 0 }}
        />
      ))}
      {[25, 50, 75].map((xPct, i) => (
        <motion.circle
          key={xPct}
          cx={`${xPct}%`} cy="50%" r="3"
          fill={BRAND}
          initial={{ scale: 0 }}
          animate={animate ? { scale: [0, 1, 0] } : { scale: 1 }}
          transition={animate ? { duration: 3, delay: 1 + i * 0.5, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
        />
      ))}
    </svg>
  );
}

export function NetworkNodes({ className = "" }: { className?: string }) {
  const animate = useMotionSafe();
  const nodes = useMemo(
    () => [
      { x: 20, y: 30 }, { x: 50, y: 20 }, { x: 80, y: 35 },
      { x: 35, y: 60 }, { x: 65, y: 55 }, { x: 50, y: 80 },
    ],
    []
  );
  const edges = useMemo(
    () => [
      [0, 1], [1, 2], [0, 3], [1, 4], [2, 4], [3, 5], [4, 5], [3, 4],
    ],
    []
  );

  return (
    <svg className={`absolute inset-0 w-full h-full pointer-events-none opacity-[0.1] ${className}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
      {edges.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a].x} y1={nodes[a].y}
          x2={nodes[b].x} y2={nodes[b].y}
          stroke={BRAND} strokeWidth="0.3"
          initial={{ pathLength: 0 }}
          animate={animate ? { pathLength: 1 } : { pathLength: 1 }}
          transition={animate ? { duration: 1.5, delay: i * 0.15, ease: "easeOut" } : { duration: 0 }}
        />
      ))}
      {nodes.map((n, i) => (
        <motion.circle
          key={i}
          cx={n.x} cy={n.y} r="2"
          fill={BRAND}
          initial={{ scale: 0 }}
          animate={animate ? { scale: [1, 1.3, 1] } : { scale: 1 }}
          transition={animate ? { duration: 3, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
        />
      ))}
    </svg>
  );
}

export function GlowLine({ className = "" }: { className?: string }) {
  const animate = useMotionSafe();
  return (
    <div className={`absolute left-0 right-0 h-px overflow-hidden pointer-events-none ${className}`}>
      <motion.div
        className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#D9FF9A]/40 to-transparent"
        initial={{ x: "-100%" }}
        animate={animate ? { x: "400%" } : {}}
        transition={animate ? { duration: 4, repeat: Infinity, ease: "linear" } : { duration: 0 }}
      />
    </div>
  );
}

export function PulseRingBorder({
  className = "",
  duration = 3,
  borderRadius = "rounded-3xl",
}: {
  className?: string;
  duration?: number;
  borderRadius?: string;
}) {
  const animate = useMotionSafe();
  if (!animate) return null;
  return (
    <motion.div
      className={`absolute inset-0 ${borderRadius} border-2 border-[#D9FF9A]/20 pointer-events-none ${className}`}
      animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0, 0.5] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export function AnimatedChipNFC({ className = "" }: { className?: string }) {
  const animate = useMotionSafe();
  return (
    <svg
      className={`pointer-events-none ${className}`}
      width="48"
      height="36"
      viewBox="0 0 48 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="2" y="6" width="20" height="16" rx="3" stroke={BRAND} strokeWidth="1.5" fill={`${BRAND}20`} />
      <line x1="8" y1="6" x2="8" y2="22" stroke={BRAND} strokeWidth="0.5" opacity={0.4} />
      <line x1="14" y1="6" x2="14" y2="22" stroke={BRAND} strokeWidth="0.5" opacity={0.4} />
      <line x1="2" y1="14" x2="22" y2="14" stroke={BRAND} strokeWidth="0.5" opacity={0.4} />
      {[0, 1, 2].map((i) => (
        <motion.path
          key={i}
          d={`M ${30 + i * 5} ${18 - i * 4} C ${34 + i * 5} ${14 - i * 4} ${34 + i * 5} ${22 + i * 4} ${30 + i * 5} ${18 + i * 4}`}
          stroke={BRAND}
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          initial={animate ? { pathLength: 0, opacity: 0 } : undefined}
          animate={animate ? { pathLength: 1, opacity: [0, 0.8, 0.4] } : { pathLength: 1, opacity: 0.4 }}
          transition={animate ? { duration: 1, delay: 0.3 + i * 0.2, repeat: Infinity, repeatDelay: 2 } : { duration: 0 }}
        />
      ))}
    </svg>
  );
}

export function StepProgressConnector({
  steps,
  currentStep,
  className = "",
}: {
  steps: number;
  currentStep: number;
  className?: string;
}) {
  const animate = useMotionSafe();
  return (
    <div className={`flex items-center gap-0 ${className}`}>
      {Array.from({ length: steps }).map((_, i) => (
        <div key={i} className="flex items-center">
          <motion.div
            className={`w-3 h-3 rounded-full border-2 flex-shrink-0 ${
              i < currentStep
                ? "bg-[#D9FF9A] border-[#D9FF9A]"
                : i === currentStep
                ? "border-[#D9FF9A] bg-transparent"
                : "border-white/20 bg-transparent"
            }`}
            initial={animate ? { scale: 0 } : false}
            animate={{ scale: 1 }}
            transition={animate ? { delay: i * 0.15, type: "spring" } : { duration: 0 }}
          />
          {i < steps - 1 && (
            <div className="w-8 h-0.5 bg-white/10 relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-[#D9FF9A]"
                initial={animate ? { scaleX: 0 } : false}
                animate={{ scaleX: i < currentStep ? 1 : 0 }}
                style={{ transformOrigin: "left" }}
                transition={animate ? { delay: i * 0.15 + 0.1, duration: 0.4 } : { duration: 0 }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function AnimatedVerificationBadge({ className = "" }: { className?: string }) {
  const animate = useMotionSafe();
  return (
    <motion.svg
      className={`pointer-events-none ${className}`}
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={animate ? { scale: 0.8, opacity: 0 } : false}
      animate={{ scale: 1, opacity: 1 }}
      transition={animate ? { type: "spring", stiffness: 200, damping: 15 } : { duration: 0 }}
    >
      <motion.path
        d="M28 4L8 14V28C8 40 16.8 50.4 28 52C39.2 50.4 48 40 48 28V14L28 4Z"
        stroke={BRAND}
        strokeWidth="2"
        fill={`${BRAND}10`}
        initial={animate ? { pathLength: 0 } : undefined}
        animate={{ pathLength: 1 }}
        transition={animate ? { duration: 1.2, ease: "easeOut" } : { duration: 0 }}
      />
      <motion.path
        d="M20 28L26 34L38 22"
        stroke={BRAND}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animate ? { pathLength: 0 } : undefined}
        animate={{ pathLength: 1 }}
        transition={animate ? { duration: 0.6, delay: 0.8, ease: "easeOut" } : { duration: 0 }}
      />
      {animate && (
        <motion.circle
          cx="28"
          cy="28"
          r="26"
          stroke={BRAND}
          strokeWidth="1"
          fill="none"
          opacity={0.2}
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
    </motion.svg>
  );
}

export function MobileNavIndicator({ className = "" }: { className?: string }) {
  const animate = useMotionSafe();
  return (
    <motion.div
      className={`h-0.5 bg-[#D9FF9A] rounded-full ${className}`}
      layoutId="mobile-nav-indicator"
      initial={animate ? { opacity: 0, scaleX: 0 } : false}
      animate={{ opacity: 1, scaleX: 1 }}
      transition={animate ? { type: "spring", stiffness: 300, damping: 25 } : { duration: 0 }}
    />
  );
}

export function PageTransitionWrapper({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const animate = useMotionSafe();
  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={animate ? { duration: 0.35, ease: "easeOut" } : { duration: 0 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
