import { type ReactNode } from "react";
import { cn } from "../../lib/utils";

export interface AnimatedBorderCardProps {
  className?: string;
  children?: ReactNode;
  borderWidth?: number;
  speed?: number;
  colors?: string[];
}

const defaultColors = [
  "#6366f1",
  "#8b5cf6",
  "#a855f7",
  "#6366f1",
];

export function AnimatedBorderCard({
  className,
  children,
  borderWidth = 2,
  speed = 4,
  colors = defaultColors,
}: AnimatedBorderCardProps) {
  const colorStops = colors
    .map((c, i) => `${c} ${(i / colors.length) * 100}%`)
    .join(", ");

  return (
    <div className={cn("relative overflow-hidden rounded-xl", className)}>
      <div
        className="absolute inset-[-50%] animate-spin"
        style={{
          background: `conic-gradient(from 0deg, ${colorStops})`,
          animationDuration: `${speed}s`,
        }}
      />
      <div
        className="absolute overflow-hidden rounded-xl bg-slate-950 dark:bg-slate-950"
        style={{
          inset: borderWidth,
          borderRadius: "calc(0.75rem - 1px)",
        }}
      >
        <div className="h-full w-full rounded-lg bg-slate-900 p-6 dark:bg-slate-900">
          {children}
        </div>
      </div>
    </div>
  );
}

export default AnimatedBorderCard;
