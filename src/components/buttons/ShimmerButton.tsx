import { forwardRef } from "react";
import { cn } from "../../lib/utils";

export interface ShimmerButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  shimmerColor?: string;
  shimmerSize?: number;
  shimmerDuration?: number;
}

const ShimmerButton = forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  (
    {
      className,
      children,
      shimmerColor = "rgba(255,255,255,0.4)",
      shimmerSize = 100,
      shimmerDuration = 2,
      style,
      ...props
    },
    ref
  ) => {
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
        style={{
          ...style,
          ["--shimmer-color" as string]: shimmerColor,
          ["--shimmer-size" as string]: `${shimmerSize}%`,
          ["--shimmer-duration" as string]: `${shimmerDuration}s`,
        }}
        {...props}
      >
        <span
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(105deg, transparent 0%, transparent 40%, var(--shimmer-color) 50%, transparent 60%, transparent 100%)`,
            backgroundSize: "200% 100%",
            animation: `shimmer var(--shimmer-duration) ease-in-out infinite`,
          }}
        />
        <span className="relative z-10">{children}</span>
      </button>
    );
  }
);

ShimmerButton.displayName = "ShimmerButton";

export { ShimmerButton };
export default ShimmerButton;
