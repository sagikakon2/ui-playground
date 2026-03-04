import { useState, useEffect, useCallback, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";

export interface SparkleTextProps {
  className?: string;
  children?: ReactNode;
  sparkleColor?: string;
  sparkleCount?: number;
}

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

export function SparkleText({
  className,
  children,
  sparkleColor = "rgba(255, 215, 0, 0.9)",
  sparkleCount = 8,
}: SparkleTextProps) {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  const addSparkle = useCallback(() => {
    setSparkles((prev) => {
      const newSparkle: Sparkle = {
        id: Date.now() + Math.random(),
        x: Math.random() * 100 - 10,
        y: Math.random() * 100 - 10,
        size: 4 + Math.random() * 6,
        delay: Math.random() * 0.5,
        duration: 0.5 + Math.random() * 1,
      };
      const next = [...prev, newSparkle].slice(-sparkleCount);
      return next;
    });
  }, [sparkleCount]);

  useEffect(() => {
    const interval = setInterval(addSparkle, 300 + Math.random() * 400);
    return () => clearInterval(interval);
  }, [addSparkle]);

  return (
    <span className={cn("relative inline-block", className)}>
      {children}
      <AnimatePresence>
        {sparkles.map((sparkle) => (
          <motion.span
            key={sparkle.id}
            className="pointer-events-none absolute"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
              width: sparkle.size,
              height: sparkle.size,
              background: sparkleColor,
              borderRadius: "50%",
              boxShadow: `0 0 ${sparkle.size * 2}px ${sparkleColor}`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
              transition: {
                duration: sparkle.duration,
                delay: sparkle.delay,
              },
            }}
            exit={{ opacity: 0 }}
            onAnimationComplete={() =>
              setSparkles((prev) => prev.filter((s) => s.id !== sparkle.id))
            }
          />
        ))}
      </AnimatePresence>
    </span>
  );
}

export default SparkleText;
