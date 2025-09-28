import { cn } from "@/lib/utils";
import type { ReactNode } from 'react';

type SectionWrapperProps = {
  id: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  titleClassName?: string;
  contentClassName?: string;
  isInsideCard?: boolean;
};

export function SectionWrapper({ id, title, subtitle, children, className, titleClassName, contentClassName, isInsideCard }: SectionWrapperProps) {
  const wrapperClasses = cn("w-full py-12 md:py-24 lg:py-32", className, { 'bg-card': isInsideCard });
  const containerClasses = cn("container px-4 md:px-6");

  return (
    <section id={id} className={wrapperClasses}>
      <div className={containerClasses}>
        {(title || subtitle) && (
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              {title && (
                <h2 className={cn("text-3xl font-bold tracking-tighter sm:text-5xl font-headline", titleClassName)}>
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        )}
        <div className={cn("mx-auto max-w-6xl", contentClassName)}>
          {children}
        </div>
      </div>
    </section>
  );
}
