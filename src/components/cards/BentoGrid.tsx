import { type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export interface BentoGridProps {
  className?: string;
  children?: ReactNode;
  cols?: number;
}

export function BentoGrid({
  className,
  children,
  cols = 3,
}: BentoGridProps) {
  return (
    <div
      className={cn("grid gap-4", className)}
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
      }}
    >
      {children}
    </div>
  );
}

export interface BentoItemProps {
  className?: string;
  children?: ReactNode;
  colSpan?: number;
  rowSpan?: number;
}

export function BentoItem({
  className,
  children,
  colSpan = 1,
  rowSpan = 1,
}: BentoItemProps) {
  return (
    <motion.div
      className={cn(
        "group overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-white/10 dark:bg-white/[0.02] dark:hover:bg-white/[0.05]",
        className
      )}
      style={{
        gridColumn: colSpan > 1 ? `span ${colSpan}` : undefined,
        gridRow: rowSpan > 1 ? `span ${rowSpan}` : undefined,
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      whileHover={{
        scale: 1.02,
        transition: { duration: 0.2 },
      }}
    >
      {children}
    </motion.div>
  );
}

export default BentoGrid;
