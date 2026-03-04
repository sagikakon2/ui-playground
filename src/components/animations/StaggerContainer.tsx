import { type ReactNode, Children } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export type StaggerDirection = "up" | "down" | "left" | "right";

export interface StaggerContainerProps {
  className?: string;
  children: ReactNode;
  staggerDelay?: number;
  direction?: StaggerDirection;
}

const directionOffset = {
  up: { y: 24, x: 0 },
  down: { y: -24, x: 0 },
  left: { x: 24, y: 0 },
  right: { x: -24, y: 0 },
};

export function StaggerContainer({
  className,
  children,
  staggerDelay = 0.1,
  direction = "up",
}: StaggerContainerProps) {
  const offset = directionOffset[direction];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        staggerDirection: 1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      x: offset.x,
      y: offset.y,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 30,
      },
    },
  };

  return (
    <motion.div
      className={cn(className)}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {Children.map(children, (child, index) => (
        <motion.div key={index} variants={itemVariants}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}

export default StaggerContainer;
