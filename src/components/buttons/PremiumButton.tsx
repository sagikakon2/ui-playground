import { forwardRef } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export interface PremiumButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  variant?: "dark" | "light" | "glass";
  size?: "sm" | "md" | "lg";
}

const variantStyles = {
  dark:
    "bg-[#1a1a1a] text-white shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-black/30",
  light:
    "bg-white text-[#1a1a1a] shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-black/15",
  glass:
    "bg-white/10 backdrop-blur-xl text-[var(--color-text-primary)] border border-white/10 hover:bg-white/15",
};

const sizeStyles = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

const PremiumButton = forwardRef<HTMLButtonElement, PremiumButtonProps>(
  (
    {
      className,
      children,
      variant = "dark",
      size = "md",
      ...props
    },
    ref
  ) => {
    return (
      <motion.button
        ref={ref}
        className={cn(
          "rounded-full font-bold transition-shadow duration-300",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]",
          "disabled:opacity-50 disabled:pointer-events-none",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        {...(props as React.ComponentProps<typeof motion.button>)}
      >
        {children}
      </motion.button>
    );
  }
);

PremiumButton.displayName = "PremiumButton";

export { PremiumButton };
export default PremiumButton;
