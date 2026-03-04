import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export interface TextRevealProps {
  className?: string;
  text: string;
  delay?: number;
  staggerDelay?: number;
  variant?: "char" | "word" | "line";
}

export function TextReveal({
  className,
  text,
  delay = 0,
  staggerDelay = 0.03,
  variant = "char",
}: TextRevealProps) {
  const items =
    variant === "char"
      ? text.split("")
      : variant === "word"
        ? text.split(" ")
        : text.split("\n");

  const container = {
    hidden: { opacity: 0 },
    visible: () => ({
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
      },
    }),
  };

  const child = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.span
      className={cn("inline-flex flex-wrap", className)}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {items.map((item, i) => (
        <motion.span
          key={i}
          variants={child}
          className={variant === "char" ? "inline-block" : "mr-[0.25em]"}
        >
          {item}
          {variant === "word" && i < items.length - 1 ? "\u00A0" : null}
          {variant === "line" && i < items.length - 1 ? "\n" : null}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default TextReveal;
