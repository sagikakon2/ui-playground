import { useCallback, useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/utils";

export interface SpotlightCardProps {
  className?: string;
  children?: ReactNode;
  spotlightColor?: string;
}

export function SpotlightCard({
  className,
  children,
  spotlightColor = "rgba(99, 102, 241, 0.15)",
}: SpotlightCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      setPosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    },
    []
  );

  const handleMouseEnter = useCallback(() => setIsHovering(true), []);
  const handleMouseLeave = useCallback(() => setIsHovering(false), []);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm dark:bg-white/[0.02]",
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {isHovering && (
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
          style={{
            left: position.x,
            top: position.y,
            width: 300,
            height: 300,
            background: `radial-gradient(circle, ${spotlightColor} 0%, transparent 70%)`,
            boxShadow: `0 0 150px 75px ${spotlightColor}`,
          }}
        />
      )}
      <div className="relative z-10 p-6">{children}</div>
    </div>
  );
}

export default SpotlightCard;
