import { useEffect, useState } from "react";
import { animate, useMotionValue, useMotionValueEvent } from "motion/react";
import { cn } from "../../lib/utils";

export interface CounterTextProps {
  className?: string;
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export function CounterText({
  className,
  value,
  duration = 2,
  prefix = "",
  suffix = "",
  decimals = 0,
}: CounterTextProps) {
  const motionValue = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState(0);

  useMotionValueEvent(motionValue, "change", (latest) => setDisplayValue(latest));

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [motionValue, value, duration]);

  const formatted = displayValue.toFixed(decimals);

  return (
    <span className={cn("tabular-nums", className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export default CounterText;
