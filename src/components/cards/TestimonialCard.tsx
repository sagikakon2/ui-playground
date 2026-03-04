import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export interface TestimonialCardProps {
  quote: string;
  author: string;
  rating?: number;
  className?: string;
  variant?: "light" | "dark";
}

const variantStyles = {
  light: {
    card: "glass-light-strong glass-highlight text-[#2D2D2D]",
    border: "border-[#2D2D2D]/20",
  },
  dark: {
    card: "bg-white/5 backdrop-blur-xl border border-white/10 text-white",
    border: "border-white/10",
  },
};

function StarIcon({
  filled,
  variant,
}: {
  filled: boolean;
  variant: "light" | "dark";
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className={cn(
        "h-5 w-5",
        filled ? "text-amber-400" : variant === "dark" ? "text-white/30" : "text-[#2D2D2D]/30"
      )}
    >
      {filled ? (
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      ) : (
        <path
          fillRule="evenodd"
          d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
          clipRule="evenodd"
        />
      )}
    </svg>
  );
}

export function TestimonialCard({
  quote,
  author,
  rating = 5,
  className,
  variant = "dark",
}: TestimonialCardProps) {
  const styles = variantStyles[variant];
  const clampedRating = Math.min(5, Math.max(1, Math.round(rating)));

  return (
    <motion.div
      className={cn(
        "relative flex flex-col overflow-hidden rounded-xl border p-6",
        styles.card,
        className
      )}
      initial={{ y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
        <span className="text-2xl font-serif leading-none">&ldquo;</span>
      </div>
      <p className="mb-7 flex-1 text-[15px] leading-relaxed">
        &ldquo;{quote}&rdquo;
      </p>
      <footer
        className={cn(
          "flex items-center justify-between border-t pt-5",
          styles.border
        )}
      >
        <span className="font-bold">{author}</span>
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map((i) => (
            <StarIcon key={i} filled={i <= clampedRating} variant={variant} />
          ))}
        </div>
      </footer>
    </motion.div>
  );
}

export default TestimonialCard;
