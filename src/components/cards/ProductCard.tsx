import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export interface ProductCardProps {
  image: string;
  imageAlt?: string;
  badge?: string;
  title: string;
  description: string;
  className?: string;
  children?: ReactNode;
  variant?: "light" | "dark";
}

const variantStyles = {
  light: {
    card: "glass-light-strong glass-highlight text-[#2D2D2D]",
    badge: "bg-white/80 backdrop-blur border border-white/60 text-[#2D2D2D]",
  },
  dark: {
    card: "bg-white/5 backdrop-blur-xl border border-white/10 text-white",
    badge: "bg-white/10 backdrop-blur border border-white/10",
  },
};

export function ProductCard({
  image,
  imageAlt,
  badge,
  title,
  description,
  className,
  children,
  variant = "dark",
}: ProductCardProps) {
  const styles = variantStyles[variant];

  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-xl border",
        styles.card,
        className
      )}
      initial={{ y: 0 }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={imageAlt ?? title}
          className="h-60 w-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        {badge && (
          <span
            className={cn(
              "absolute right-5 top-5 rounded-full px-4 py-1.5 text-sm font-medium backdrop-blur",
              styles.badge
            )}
          >
            {badge}
          </span>
        )}
      </div>
      <div className="flex flex-col p-8">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed opacity-60">
          {description}
        </p>
        {children && <div className="mt-6">{children}</div>}
      </div>
    </motion.div>
  );
}

export default ProductCard;
