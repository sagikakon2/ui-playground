import { type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export type FloatingActionButtonSize = "sm" | "md" | "lg";
export type FloatingActionButtonPosition = "bottom-right" | "bottom-left";

export interface FloatingActionButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  color?: string;
  size?: FloatingActionButtonSize;
  pulse?: boolean;
  position?: FloatingActionButtonPosition;
}

const sizeMap = {
  sm: "w-12 h-12",
  md: "w-14 h-14",
  lg: "w-16 h-16",
} as const;

export function FloatingActionButton({
  children,
  className,
  onClick,
  href,
  color = "var(--color-accent)",
  size = "md",
  pulse = true,
  position = "bottom-right",
}: FloatingActionButtonProps) {
  const positionClass =
    position === "bottom-right"
      ? "bottom-6 right-6"
      : "bottom-6 left-6";

  const content = (
    <>
      {pulse && (
        <motion.span
          className="absolute inset-0 rounded-full -z-10"
          style={{ backgroundColor: color }}
          animate={{
            scale: [1, 1.5, 1.5],
            opacity: [0.6, 0, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          aria-hidden
        />
      )}
      <span className="relative z-10 flex items-center justify-center">
        {children}
      </span>
    </>
  );

  const buttonClass = cn(
    "fixed z-50 rounded-full shadow-lg",
    "flex items-center justify-center",
    sizeMap[size],
    positionClass,
    className
  );

  const motionProps = {
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { type: "spring" as const, stiffness: 260, damping: 20 },
    whileHover: { scale: 1.1 },
    whileTap: { scale: 0.9 },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        className={buttonClass}
        style={{ backgroundColor: color }}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={buttonClass}
      style={{ backgroundColor: color }}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}

export default FloatingActionButton;
