import { cn } from "../../lib/utils";

export interface SectionDividerProps {
  color?: string;
  opacity?: number;
  className?: string;
  maxWidth?: string;
}

export function SectionDivider({
  color = "var(--color-accent)",
  opacity = 0.25,
  className,
  maxWidth = "64rem",
}: SectionDividerProps) {
  return (
    <div
      className={cn("h-px w-full mx-auto", className)}
      style={{
        maxWidth,
        background: `linear-gradient(to right, transparent, ${color}, transparent)`,
        opacity,
      }}
    />
  );
}

export default SectionDivider;
