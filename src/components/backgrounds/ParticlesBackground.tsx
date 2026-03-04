import { type ReactNode, useMemo } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

const DEFAULT_COLORS = ["#6366f1", "#8b5cf6", "#06b6d4", "#ec4899", "#f59e0b"];

export interface ParticlesBackgroundProps {
  className?: string;
  children?: ReactNode;
  count?: number;
  colors?: string[];
}

export function ParticlesBackground({
  className,
  children,
  count = 50,
  colors = DEFAULT_COLORS,
}: ParticlesBackgroundProps) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 4 + Math.random() * 8,
        duration: 8 + Math.random() * 12,
        delay: Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
      })),
    [count, colors]
  );

  return (
    <div className={cn("relative min-h-screen w-full overflow-hidden", className)}>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full blur-sm"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, -10, 0],
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      {children && (
        <div className="relative z-10 size-full">{children}</div>
      )}
    </div>
  );
}

export default ParticlesBackground;
