import { type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

const DEFAULT_COLORS = ["#6366f1", "#8b5cf6", "#06b6d4", "#ec4899", "#f59e0b"];

export interface MeshGradientProps {
  className?: string;
  children?: ReactNode;
  colors?: string[];
}

export function MeshGradient({
  className,
  children,
  colors = DEFAULT_COLORS,
}: MeshGradientProps) {
  const blobs = colors.map((color, i) => ({
    id: i,
    color,
    x: 20 + (i * 60) % 80,
    y: 20 + (i * 40) % 80,
    size: 300 + i * 80,
    duration: 15 + i * 3,
    delay: i * 0.5,
  }));

  return (
    <div className={cn("relative min-h-screen w-full overflow-hidden", className)}>
      {blobs.map((blob) => (
        <motion.div
          key={blob.id}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            left: `${blob.x}%`,
            top: `${blob.y}%`,
            width: blob.size,
            height: blob.size,
            background: `radial-gradient(circle, ${blob.color} 0%, transparent 70%)`,
            filter: "blur(60px)",
            opacity: 0.6,
          }}
          animate={{
            x: ["0%", "10%", "-5%", "0%"],
            y: ["0%", "-8%", "12%", "0%"],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: blob.duration,
            delay: blob.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      <div className="absolute inset-0 bg-black/20 mix-blend-multiply" />
      {children && (
        <div className="relative z-10 size-full">{children}</div>
      )}
    </div>
  );
}

export default MeshGradient;
