import { forwardRef } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export interface GlowButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  glowColor?: string;
  variant?: "default" | "outline" | "ghost";
}

const variantStyles = {
  default:
    "bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)]",
  outline:
    "bg-transparent border-2 border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10",
  ghost:
    "bg-transparent text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10",
};

const GlowButton = forwardRef<HTMLButtonElement, GlowButtonProps>(
  (
    {
      className,
      children,
      glowColor = "var(--color-accent-glow)",
      variant = "default",
      ...props
    },
    ref
  ) => {
    return (
      <motion.button
        ref={ref}
        className={cn(
          "relative px-6 py-3 font-medium rounded-lg overflow-visible",
          variantStyles[variant],
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]",
          "disabled:opacity-50 disabled:pointer-events-none",
          className
        )}
        style={{
          ["--glow-color" as string]: glowColor,
          boxShadow: `0 0 15px ${glowColor}, 0 0 30px ${glowColor}`,
        }}
        initial={{ boxShadow: `0 0 15px ${glowColor}, 0 0 30px ${glowColor}` }}
        animate={{
          boxShadow: [
            `0 0 15px ${glowColor}, 0 0 30px ${glowColor}`,
            `0 0 25px ${glowColor}, 0 0 50px ${glowColor}`,
            `0 0 15px ${glowColor}, 0 0 30px ${glowColor}`,
          ],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{
          boxShadow: `0 0 30px ${glowColor}, 0 0 60px ${glowColor}, 0 0 90px ${glowColor}`,
          transition: { duration: 0.2 },
        }}
        {...(props as React.ComponentProps<typeof motion.button>)}
      >
        {children}
      </motion.button>
    );
  }
);

GlowButton.displayName = "GlowButton";

export { GlowButton };
export default GlowButton;
