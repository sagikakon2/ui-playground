import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export interface StepCardProps {
  step: number;
  title: string;
  description: string;
  className?: string;
  variant?: "light" | "dark";
}

const variantStyles = {
  light: {
    card: "glass-light-strong glass-highlight text-[#2D2D2D]",
    step: "bg-white/80 backdrop-blur border border-white/60",
  },
  dark: {
    card: "bg-white/5 backdrop-blur-xl border border-white/10 text-white",
    step: "bg-white/10 backdrop-blur border border-white/10",
  },
};

export function StepCard({
  step,
  title,
  description,
  className,
  variant = "dark",
}: StepCardProps) {
  const styles = variantStyles[variant];
  const stepFormatted = step.toString().padStart(2, "0");

  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-xl border p-6",
        styles.card,
        className
      )}
      initial={{ y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div
        className={cn(
          "mb-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-bold text-[var(--color-accent)]",
          styles.step
        )}
      >
        {stepFormatted}
      </div>
      <h3 className="mb-3 text-lg font-bold">{title}</h3>
      <p className="text-sm leading-relaxed opacity-55">{description}</p>
    </motion.div>
  );
}

export default StepCard;
