import { type ReactNode, useCallback, useRef, useState } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export interface FloatingDockItem {
  icon: ReactNode;
  label: string;
  onClick?: () => void;
}

export interface FloatingDockProps {
  items: FloatingDockItem[];
  className?: string;
}

const MAGNIFICATION = 1.5;
const MAGNIFICATION_RADIUS = 80;

function getScale(distance: number): number {
  if (distance >= MAGNIFICATION_RADIUS) return 1;
  const factor = 1 - distance / MAGNIFICATION_RADIUS;
  return 1 + factor * (MAGNIFICATION - 1);
}

export function FloatingDock({ items, className }: FloatingDockProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(
    null
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      setMousePos({
        x: e.clientX - rect.left - rect.width / 2,
        y: e.clientY - rect.bottom,
      });
    },
    []
  );

  const handleMouseLeave = useCallback(() => setMousePos(null), []);

  return (
    <div
      ref={containerRef}
      className={cn(
        "fixed bottom-6 left-1/2 -translate-x-1/2 z-50",
        "flex items-center gap-2 px-4 py-3 rounded-2xl",
        "bg-neutral-900/80 backdrop-blur-xl border border-neutral-700/50",
        "shadow-xl shadow-black/20",
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {items.map((item, index) => {
        const distance =
          mousePos !== null
            ? Math.hypot(
                mousePos.x - (index * 56 - (items.length * 56) / 2 + 28),
                mousePos.y + 24
              )
            : Infinity;
        const scale = getScale(distance);

        return (
          <motion.button
            key={index}
            type="button"
            className={cn(
              "relative flex flex-col items-center justify-center",
              "w-14 h-14 rounded-xl",
              "text-neutral-300 hover:text-white",
              "transition-colors duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900"
            )}
            onClick={item.onClick}
            animate={{ scale }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 25,
            }}
            title={item.label}
          >
            <span className="flex items-center justify-center size-8">
              {item.icon}
            </span>
            <span className="absolute -bottom-6 text-xs font-medium opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap">
              {item.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

export default FloatingDock;
