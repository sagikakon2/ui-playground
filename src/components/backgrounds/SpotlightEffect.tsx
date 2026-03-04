import { type ReactNode, useCallback, useRef, useState } from "react";
import { cn } from "../../lib/utils";

export interface SpotlightEffectProps {
  className?: string;
  children?: ReactNode;
  size?: number;
  color?: string;
}

export function SpotlightEffect({
  className,
  children,
  size = 400,
  color = "rgba(99, 102, 241, 0.15)",
}: SpotlightEffectProps) {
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
      className={cn("relative min-h-screen w-full overflow-hidden", className)}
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
            width: size,
            height: size,
            background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
            boxShadow: `0 0 ${size}px ${size / 2}px ${color}`,
          }}
        />
      )}
      {children && (
        <div className="relative z-10 size-full">{children}</div>
      )}
    </div>
  );
}

export default SpotlightEffect;
