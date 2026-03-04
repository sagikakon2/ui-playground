import { type ReactNode } from "react";
import { cn } from "../../lib/utils";

const DEFAULT_COLORS = [
  "#0d9488",
  "#6366f1",
  "#8b5cf6",
  "#06b6d4",
  "#ec4899",
];

export interface AuroraBackgroundProps {
  className?: string;
  children?: ReactNode;
  colors?: string[];
}

export function AuroraBackground({
  className,
  children,
  colors = DEFAULT_COLORS,
}: AuroraBackgroundProps) {
  const gradientStops = colors
    .map((c, i) => `${c} ${(i / (colors.length - 1)) * 100}%`)
    .join(", ");

  return (
    <div className={cn("relative min-h-screen w-full overflow-hidden", className)}>
      <div
        className="absolute inset-0 opacity-80"
        style={{
          background: `linear-gradient(135deg, ${gradientStops})`,
          backgroundSize: "400% 400%",
          animation: "aurora-shift 15s ease infinite",
        }}
      />
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background: `linear-gradient(225deg, ${gradientStops})`,
          backgroundSize: "400% 400%",
          animation: "aurora-shift 18s ease infinite reverse",
        }}
      />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background: `linear-gradient(315deg, ${gradientStops})`,
          backgroundSize: "400% 400%",
          animation: "aurora-shift 20s ease infinite 2s",
        }}
      />
      <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
      <style>{`
        @keyframes aurora-shift {
          0%, 100% { background-position: 0% 50%; }
          25% { background-position: 50% 0%; }
          50% { background-position: 100% 50%; }
          75% { background-position: 50% 100%; }
        }
      `}</style>
      {children && (
        <div className="relative z-10 size-full">{children}</div>
      )}
    </div>
  );
}

export default AuroraBackground;
