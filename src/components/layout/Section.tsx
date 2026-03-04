import { type ReactNode } from "react";
import { cn } from "../../lib/utils";

export interface SectionProps {
  className?: string;
  children: ReactNode;
  title?: string;
  subtitle?: string;
  id?: string;
}

export function Section({
  className,
  children,
  title,
  subtitle,
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "w-full max-w-7xl mx-auto px-6 py-16 sm:px-8 sm:py-20 lg:px-12",
        className
      )}
    >
      {(title || subtitle) && (
        <div className="mb-12 sm:mb-16">
          {title && (
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-2 text-base text-neutral-400 sm:text-lg max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

export default Section;
