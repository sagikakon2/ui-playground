import { cn } from "../../lib/utils";

export interface GlassOrbProps {
  className?: string;
  size?: string;
  color?: string;
  animate?: boolean;
  duration?: number;
}

export function GlassOrb({
  className,
  size = "300px",
  color = "rgba(99, 102, 241, 0.1)",
  animate = true,
  duration = 8,
}: GlassOrbProps) {
  return (
    <div
      className={cn("absolute rounded-full pointer-events-none", className)}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at center, ${color} 0%, transparent 70%)`,
        ...(animate && {
          animation: `float ${duration}s ease-in-out infinite`,
        }),
      }}
    />
  );
}

export default GlassOrb;
