import { useCallback, useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/utils";

export interface TiltCardProps {
  className?: string;
  children?: ReactNode;
  tiltAmount?: number;
  glare?: boolean;
}

export function TiltCard({
  className,
  children,
  tiltAmount = 15,
  glare = false,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0 });
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = cardRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateX = (y - 0.5) * -2 * tiltAmount;
      const rotateY = (x - 0.5) * 2 * tiltAmount;
      setTransform({ rotateX, rotateY });
      setGlarePosition({ x: x * 100, y: y * 100 });
    },
    [tiltAmount]
  );

  const handleMouseLeave = useCallback(() => {
    setTransform({ rotateX: 0, rotateY: 0 });
    setGlarePosition({ x: 50, y: 50 });
  }, []);

  return (
    <div
      ref={cardRef}
      className={cn("relative", className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "1000px",
      }}
    >
      <div
        className="relative h-full w-full transition-transform duration-100 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg)`,
        }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-xl bg-white/10 shadow-xl backdrop-blur-sm dark:bg-white/5">
          {children}
        </div>
        {glare && (
          <div
            className="pointer-events-none absolute inset-0 rounded-xl opacity-30"
            style={{
              background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}% 20%, rgba(255,255,255,0.8) 0%, transparent 50%)`,
              transform: "translateZ(1px)",
            }}
          />
        )}
      </div>
    </div>
  );
}

export default TiltCard;
