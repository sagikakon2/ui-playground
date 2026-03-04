import { forwardRef } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export interface GradientBorderButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  gradientColors?: string[];
  speed?: number;
}

const defaultGradientColors = [
  "var(--color-accent)",
  "var(--color-violet)",
  "var(--color-cyan)",
  "var(--color-accent)",
];

const GradientBorderButton = forwardRef<
  HTMLButtonElement,
  GradientBorderButtonProps
>(
  (
    {
      className,
      children,
      gradientColors = defaultGradientColors,
      speed = 3,
      ...props
    },
    ref
  ) => {
    const gradientString = gradientColors.join(", ");

    return (
      <div className="relative inline-block rounded-lg p-[2px] overflow-hidden">
        <motion.div
          className="absolute inset-0 rounded-lg"
          style={{
            background: `conic-gradient(from 0deg, ${gradientString})`,
            backgroundSize: "100% 100%",
          }}
          animate={{ rotate: 360 }}
          transition={{
            duration: speed,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <button
          ref={ref}
          className={cn(
            "relative z-10 w-full px-6 py-3 font-medium rounded-[6px]",
            "bg-[var(--color-bg)] text-[var(--color-text-primary)]",
            "transition-colors duration-200 hover:bg-[var(--color-surface)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]",
            "disabled:opacity-50 disabled:pointer-events-none",
            className
          )}
          {...props}
        >
          {children}
        </button>
      </div>
    );
  }
);

GradientBorderButton.displayName = "GradientBorderButton";

export { GradientBorderButton };
export default GradientBorderButton;
