import { useState, useEffect } from "react";
import { cn } from "../../lib/utils";

export interface TypewriterTextProps {
  className?: string;
  texts: string[];
  speed?: number;
  deleteSpeed?: number;
  pauseDuration?: number;
}

export function TypewriterText({
  className,
  texts,
  speed = 100,
  deleteSpeed = 50,
  pauseDuration = 2000,
}: TypewriterTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const currentText = texts[currentIndex % texts.length];

  useEffect(() => {
    if (isPaused) return;

    if (!isDeleting) {
      if (displayText.length < currentText.length) {
        const timeout = setTimeout(
          () => setDisplayText(currentText.slice(0, displayText.length + 1)),
          speed
        );
        return () => clearTimeout(timeout);
      }
      setIsPaused(true);
      const timeout = setTimeout(() => {
        setIsDeleting(true);
        setIsPaused(false);
      }, pauseDuration);
      return () => clearTimeout(timeout);
    }

    if (displayText.length > 0) {
      const timeout = setTimeout(
        () => setDisplayText(displayText.slice(0, -1)),
        deleteSpeed
      );
      return () => clearTimeout(timeout);
    }

    setIsDeleting(false);
    setCurrentIndex((i) => i + 1);
  }, [
    displayText,
    currentText,
    isDeleting,
    isPaused,
    speed,
    deleteSpeed,
    pauseDuration,
  ]);

  return (
    <span className={cn("inline", className)}>
      {displayText}
      <span
        className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-current"
        aria-hidden
      />
    </span>
  );
}

export default TypewriterText;
