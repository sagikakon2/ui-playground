import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export interface SectionHeaderProps {
  label?: string;
  heading: string;
  subtitle?: string;
  labelColor?: string;
  align?: "center" | "left" | "right";
  className?: string;
  headingClassName?: string;
}

const alignStyles = {
  center: "text-center items-center",
  left: "text-left items-start",
  right: "text-right items-end",
};

export function SectionHeader({
  label,
  heading,
  subtitle,
  labelColor = "var(--color-accent)",
  align = "center",
  className,
  headingClassName,
}: SectionHeaderProps) {
  return (
    <motion.div
      className={cn("flex flex-col", alignStyles[align], className)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {label && (
        <span
          className="inline-block text-sm font-bold tracking-widest uppercase mb-2"
          style={{ color: labelColor }}
        >
          {label}
        </span>
      )}
      <h2
        className={cn(
          "text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight",
          headingClassName
        )}
      >
        {heading}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-lg opacity-60 mt-4 max-w-lg",
            align === "center" && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export default SectionHeader;
