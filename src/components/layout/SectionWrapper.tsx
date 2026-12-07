import { forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
  id?: string;
  className?: string;
  children: React.ReactNode;
  background?: 'default' | 'muted' | 'gradient' | 'bordered';
  padding?: 'sm' | 'md' | 'lg' | 'xl';
  container?: boolean;
}

const backgroundStyles = {
  default: 'bg-background',
  muted: 'bg-muted/30',
  gradient: 'bg-gradient-to-b from-background via-muted/20 to-background',
  bordered: 'bg-background border-y border-border',
};

const paddingStyles = {
  sm: 'py-12 sm:py-16',
  md: 'py-16 sm:py-24 lg:py-32',
  lg: 'py-20 sm:py-28 lg:py-40',
  xl: 'py-24 sm:py-32 lg:py-48',
};

export const SectionWrapper = forwardRef<HTMLElement, SectionWrapperProps>(
  (
    {
      id,
      className,
      children,
      background = 'default',
      padding = 'md',
      container = true,
      ...props
    },
    ref
  ) => {
    return (
      <section
        ref={ref}
        id={id}
        className={cn(
          'w-full',
          backgroundStyles[background],
          paddingStyles[padding],
          className
        )}
        {...props}
      >
        {container ? (
          <div className="container-custom">{children}</div>
        ) : (
          children
        )}
      </section>
    );
  }
);
SectionWrapper.displayName = 'SectionWrapper';

export interface SectionHeaderProps {
  title: string;
  description?: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export function SectionHeader({
  title,
  description,
  subtitle,
  align = 'left',
  className,
}: SectionHeaderProps) {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <div className={cn('mb-12 lg:mb-16', alignClasses[align], className)}>
      {subtitle && (
        <span className="inline-block px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full mb-4">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}