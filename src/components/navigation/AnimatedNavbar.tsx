import { type ReactNode, useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { cn } from "../../lib/utils";

export interface AnimatedNavbarItem {
  label: string;
  href: string;
}

export interface AnimatedNavbarProps {
  items: AnimatedNavbarItem[];
  logo?: ReactNode;
  className?: string;
}

export function AnimatedNavbar({
  items,
  logo,
  className,
}: AnimatedNavbarProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = items.map((item) => {
        const el = document.querySelector(item.href);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      });
      const scroll = window.scrollY + 150;
      let idx = 0;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (scroll >= sections[i]) {
          idx = i;
          break;
        }
      }
      setActiveIndex(idx);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [items]);

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50",
        "flex items-center justify-between px-6",
        "border-b transition-colors duration-300",
        isScrolled
          ? "bg-white/5 backdrop-blur-xl border-white/10"
          : "bg-transparent border-transparent",
        className
      )}
      initial={false}
      animate={{ height: isScrolled ? 60 : 80 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
    >
      {logo && (
        <a href="#" className="flex items-center shrink-0">
          {logo}
        </a>
      )}
      <nav className="flex items-center gap-1">
        {items.map((item, index) => (
          <a
            key={item.href}
            href={item.href}
            className={cn(
              "relative px-4 py-2 text-sm font-medium rounded-lg",
              "text-neutral-400 hover:text-white transition-colors",
              activeIndex === index && "text-white"
            )}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector(item.href)?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            {activeIndex === index && (
              <motion.span
                layoutId="navbar-indicator"
                className="absolute inset-0 bg-white/10 rounded-lg"
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 30,
                }}
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </a>
        ))}
      </nav>
    </motion.header>
  );
}

export default AnimatedNavbar;
