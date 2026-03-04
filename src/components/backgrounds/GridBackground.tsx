import { type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export type GridVariant = "grid" | "dots" | "lines";

export interface GridBackgroundProps {
  className?: string;
  children?: ReactNode;
  variant?: GridVariant;
  color?: string;
}

export function GridBackground({
  className,
  children,
  variant = "grid",
  color = "rgba(255,255,255,0.08)",
}: GridBackgroundProps) {
  const dotPattern =
    "radial-gradient(circle, currentColor 1px, transparent 1px)";
  const gridPattern =
    "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)";
  const linePattern =
    "linear-gradient(to right, currentColor 1px, transparent 1px)";

  const patternStyle =
    variant === "dots"
      ? { backgroundImage: dotPattern }
      : variant === "lines"
        ? { backgroundImage: linePattern }
        : { backgroundImage: gridPattern };

  const size = variant === "dots" ? "24px 24px" : "40px 40px";

  return (
    <div className={cn("relative min-h-screen w-full overflow-hidden", className)}>
      <motion.div
        className="absolute inset-0"
        style={{
          ...patternStyle,
          backgroundSize: size,
          color,
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 70%)",
        }}
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      {children && (
        <div className="relative z-10 size-full">{children}</div>
      )}
    </div>
  );
}

export default GridBackground;
