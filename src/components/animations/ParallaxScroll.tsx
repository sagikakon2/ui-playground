import { type ReactNode, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "../../lib/utils";

export type ParallaxDirection = "vertical" | "horizontal";

export interface ParallaxScrollProps {
  className?: string;
  children: ReactNode;
  speed?: number;
  direction?: ParallaxDirection;
}

export function ParallaxScroll({
  className,
  children,
  speed = 0.5,
  direction = "vertical",
}: ParallaxScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    direction === "vertical" ? ["0%", `${speed * 100}%`] : ["0%", "0%"]
  );
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    direction === "horizontal" ? ["0%", `${speed * 100}%`] : ["0%", "0%"]
  );

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div
        style={{
          y: direction === "vertical" ? y : undefined,
          x: direction === "horizontal" ? x : undefined,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default ParallaxScroll;
