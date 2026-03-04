import { type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export interface GlassCardProps {
  className?: string;
  children?: ReactNode;
  variant?: "default" | "accent" | "highlight";
}

const variantStyles = {
  default:
    "bg-white/10 dark:bg-white/5 border-white/20 dark:border-white/10",
  accent:
    "bg-indigo-500/10 dark:bg-indigo-500/5 border-indigo-400/30 dark:border-indigo-400/20",
  highlight:
    "bg-amber-500/10 dark:bg-amber-500/5 border-amber-400/30 dark:border-amber-400/20",
};

export function GlassCard({
  className,
  children,
  variant = "default",
}: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-xl border backdrop-blur-xl",
        variantStyles[variant],
        className
      )}
      initial={{ y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div
        className="absolute inset-0 rounded-xl opacity-30"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(255,255,255,0.05) 100%)",
        }}
      />
      <div className="absolute inset-0 rounded-xl border border-white/10" />
      <div
        className="absolute inset-[-100%] animate-spin opacity-20"
        style={{ animationDuration: "8s" }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `conic-gradient(from 0deg, transparent, rgba(255,255,255,0.3), transparent, rgba(255,255,255,0.2), transparent)`,
          }}
        />
      </div>
      <div className="relative z-10 p-6">{children}</div>
    </motion.div>
  );
}

export default GlassCard;
