import { type ReactNode } from "react";
import { cn } from "../../lib/utils";

export interface GradientTextProps {
  className?: string;
  children?: ReactNode;
  colors?: string[];
  animationSpeed?: number;
}

const defaultColors = [
  "#6366f1",
  "#8b5cf6",
  "#ec4899",
  "#f43f5e",
  "#6366f1",
];

export function GradientText({
  className,
  children,
  colors = defaultColors,
  animationSpeed = 5,
}: GradientTextProps) {
  const colorStops = colors
    .map((c, i) => `${c} ${(i / (colors.length - 1)) * 100}%`)
    .join(", ");

  return (
    <span
      className={cn(
        "inline-block bg-clip-text text-transparent",
        className
      )}
      style={{
        backgroundImage: `linear-gradient(90deg, ${colorStops})`,
        backgroundSize: "200% auto",
        animation: `gradient-shift ${animationSpeed}s ease infinite`,
      }}
    >
      {children}
    </span>
  );
}

export default GradientText;
