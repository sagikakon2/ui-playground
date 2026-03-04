import { forwardRef } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export interface GlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  variant?: "default" | "accent" | "danger";
}

const variantStyles = {
  default:
    "bg-white/5 border-white/10 text-[var(--color-text-primary)] hover:bg-white/10 hover:border-white/15",
  accent:
    "bg-[var(--color-accent)]/20 border-[var(--color-accent)]/30 text-[var(--color-accent)] hover:bg-[var(--color-accent)]/30 hover:border-[var(--color-accent)]/50",
  danger:
    "bg-[var(--color-rose)]/20 border-[var(--color-rose)]/30 text-[var(--color-rose)] hover:bg-[var(--color-rose)]/30 hover:border-[var(--color-rose)]/50",
};

const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, children, variant = "default", ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        className={cn(
          "relative px-6 py-3 font-medium rounded-lg",
          "backdrop-blur-xl border",
          "transition-colors duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]",
          "disabled:opacity-50 disabled:pointer-events-none",
          variantStyles[variant],
          className
        )}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        {...(props as React.ComponentProps<typeof motion.button>)}
      >
        {children}
      </motion.button>
    );
  }
);

GlassButton.displayName = "GlassButton";

export { GlassButton };
export default GlassButton;
