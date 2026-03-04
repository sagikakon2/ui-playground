import React, {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "../../lib/utils";

export interface CarouselProps {
  children: ReactNode;
  className?: string;
  itemClassName?: string;
  showDots?: boolean;
  showArrows?: boolean;
  gap?: string;
  dotColor?: string;
  arrowClassName?: string;
}

export function Carousel({
  children,
  className,
  itemClassName,
  showDots = true,
  showArrows = true,
  gap = "1.5rem",
  dotColor = "var(--color-accent)",
  arrowClassName,
}: CarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const rafRef = useRef<number | null>(null);

  const items = React.Children.toArray(children);
  const itemCount = items.length;

  const scrollTo = useCallback(
    (index: number) => {
      const container = containerRef.current;
      if (!container || index < 0 || index >= itemCount) return;
      const target = container.children[index] as HTMLElement;
      if (target) {
        target.scrollIntoView({ behavior: "smooth", inline: "center" });
      }
    },
    [itemCount]
  );

  const handlePrev = useCallback(() => {
    const next = activeIndex > 0 ? activeIndex - 1 : itemCount - 1;
    scrollTo(next);
  }, [activeIndex, itemCount, scrollTo]);

  const handleNext = useCallback(() => {
    const next = activeIndex < itemCount - 1 ? activeIndex + 1 : 0;
    scrollTo(next);
  }, [activeIndex, itemCount, scrollTo]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || itemCount === 0) return;

    const updateActiveIndex = () => {
      const scrollLeft = container.scrollLeft;
      const itemWidth = container.children[0]?.getBoundingClientRect().width ?? 0;
      const gapNum = parseFloat(gap) || 24;
      const totalItemWidth = itemWidth + gapNum;
      const index = Math.round(scrollLeft / totalItemWidth);
      const clamped = Math.max(0, Math.min(index, itemCount - 1));
      setActiveIndex(clamped);
    };

    const handleScroll = () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateActiveIndex);
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    updateActiveIndex();

    return () => {
      container.removeEventListener("scroll", handleScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [gap, itemCount]);

  const arrowButtonClass = cn(
    "flex items-center justify-center w-10 h-10 rounded-xl",
    "bg-white/5 border border-white/10 backdrop-blur",
    "text-white/80 hover:text-white hover:bg-white/10",
    "transition-colors duration-200",
    arrowClassName
  );

  return (
    <div className={cn("relative", className)}>
      <div
        ref={containerRef}
        className={cn(
          "flex overflow-x-auto snap-x snap-mandatory scrollbar-hide",
          "scroll-smooth"
        )}
        style={{ gap }}
      >
        {items.map((child, index) => (
          <div
            key={index}
            className={cn(
              "shrink-0 snap-center w-[85vw] sm:w-[380px]",
              itemClassName
            )}
          >
            {child}
          </div>
        ))}
      </div>

      {showDots && itemCount > 1 && (
        <div className="flex justify-center gap-2 mt-4">
          {items.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => scrollTo(index)}
              className={cn(
                "rounded-full transition-all duration-300",
                index === activeIndex ? "h-2.5" : "h-2 w-2"
              )}
              style={{
                width: index === activeIndex ? "1.25rem" : "0.5rem",
                backgroundColor:
                  index === activeIndex ? dotColor : "rgba(255,255,255,0.3)",
              }}
            />
          ))}
        </div>
      )}

      {showArrows && itemCount > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous slide"
            onClick={handlePrev}
            className={cn(
              "absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10",
              arrowButtonClass
            )}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={handleNext}
            className={cn(
              "absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10",
              arrowButtonClass
            )}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </>
      )}
    </div>
  );
}

export default Carousel;
