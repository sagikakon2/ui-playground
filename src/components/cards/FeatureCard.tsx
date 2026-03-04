import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export interface FeatureCardProps {
  icon?: ReactNode;
  tag?: string;
  title: string;
  description: string;
  className?: string;
  variant?: "light" | "dark";
  iconClassName?: string;
}

const variantStyles = {
  light: {
    card: "glass-light-strong glass-highlight text-[#2D2D2D]",
  },
  dark: {
    card: "bg-white/5 backdrop-blur-xl border border-white/10 text-white",
  },
};

export function FeatureCard({
  icon,
  tag,
  title,
  description,
  className,
  variant = "dark",
  iconClassName,
}: FeatureCardProps) {
  const styles = variantStyles[variant];

  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-xl border p-6",
        styles.card,
        className
      )}
      initial={{ y: 0 }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {icon && (
        <div
          className={cn(
            "mb-4 flex w-16 h-16 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-accent)]/10",
            iconClassName
          )}
        >
          {icon}
        </div>
      )}
      {tag && (
        <span className="mb-3 inline-block rounded-full bg-[var(--color-accent)]/20 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-[var(--color-accent)]">
          {tag}
        </span>
      )}
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed opacity-60">{description}</p>
    </motion.div>
  );
}

export default FeatureCard;
