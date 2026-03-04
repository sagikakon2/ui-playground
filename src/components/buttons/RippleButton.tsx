import { forwardRef, useCallback, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";

export interface RippleButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  rippleColor?: string;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

const RippleButton = forwardRef<HTMLButtonElement, RippleButtonProps>(
  (
    {
      className,
      children,
      rippleColor = "rgba(255,255,255,0.5)",
      onClick,
      ...props
    },
    ref
  ) => {
    const [ripples, setRipples] = useState<Ripple[]>([]);
    const [nextId, setNextId] = useState(0);

    const handleClick = useCallback(
      (e: React.MouseEvent<HTMLButtonElement>) => {
        const button = e.currentTarget;
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const newRipple: Ripple = { id: nextId, x, y };
        setRipples((prev) => [...prev, newRipple]);
        setNextId((id) => id + 1);

        setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
        }, 600);

        onClick?.(e);
      },
      [nextId, onClick]
    );

    return (
      <button
        ref={ref}
        className={cn(
          "relative overflow-hidden px-6 py-3 font-medium rounded-lg",
          "bg-[var(--color-accent)] text-white",
          "transition-colors duration-200 hover:bg-[var(--color-accent-hover)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]",
          "disabled:opacity-50 disabled:pointer-events-none",
          className
        )}
        onClick={handleClick}
        {...props}
      >
        <AnimatePresence>
          {ripples.map((ripple) => (
            <motion.span
              key={ripple.id}
              className="absolute rounded-full pointer-events-none"
              style={{
                left: ripple.x,
                top: ripple.y,
                width: 0,
                height: 0,
                transform: "translate(-50%, -50%)",
                background: `radial-gradient(circle, ${rippleColor} 0%, transparent 70%)`,
                boxShadow: `0 0 20px ${rippleColor}, 0 0 40px ${rippleColor}`,
              }}
              initial={{ width: 0, height: 0, opacity: 1 }}
              animate={{
                width: 400,
                height: 400,
                opacity: 0,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
              }}
            />
          ))}
        </AnimatePresence>
        <span className="relative z-10">{children}</span>
      </button>
    );
  }
);

RippleButton.displayName = "RippleButton";

export { RippleButton };
export default RippleButton;
