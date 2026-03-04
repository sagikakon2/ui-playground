import { type ReactNode, useRef, useState } from "react";
import { cn } from "../../lib/utils";

export type MarqueeDirection = "left" | "right";

export interface MarqueeProps {
  className?: string;
  children: ReactNode;
  speed?: number;
  direction?: MarqueeDirection;
  pauseOnHover?: boolean;
  gap?: string;
}

export function Marquee({
  className,
  children,
  speed = 30,
  direction = "left",
  pauseOnHover = true,
  gap = "2rem",
}: MarqueeProps) {
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className={cn("overflow-hidden", className)}
      ref={containerRef}
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
    >
      <div
        className="flex shrink-0"
        style={{
          width: "max-content",
          animation: isPaused ? "none" : `marquee ${speed}s linear infinite`,
          animationDirection: direction === "right" ? "reverse" : "normal",
          gap,
        }}
      >
        <span className="flex shrink-0">{children}</span>
        <span className="flex shrink-0" aria-hidden>
          {children}
        </span>
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

export default Marquee;
