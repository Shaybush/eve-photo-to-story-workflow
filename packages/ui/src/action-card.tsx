import { type ReactNode } from 'react';
import { cn } from "./lib/utils";

export interface ActionCardProps {
  /**
   * Icon component to display
   */
  icon: ReactNode;
  /**
   * Title text
   */
  title: string;
  /**
   * Gradient color for the bottom bar
   * Should be a CSS gradient string
   */
  gradient: string;
  /**
   * Click handler
   */
  onClick?: () => void;
  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * Action card component with icon, title, and gradient bottom bar
 * Features hover effects with transform and shadow
 * 
 * @example
 * ```tsx
 * <ActionCard
 *   icon={<CalendarIcon size={48} />}
 *   title="Book a new appointment"
 *   gradient="linear-gradient(90deg, var(--color-success) 0%, var(--color-info) 100%)"
 *   onClick={() => console.log('clicked')}
 * />
 * ```
 */
export function ActionCard({
  icon,
  title,
  gradient,
  onClick,
  className,
}: ActionCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'relative overflow-hidden cursor-pointer',
        'bg-[var(--surface)] rounded-xl',
        'p-8 text-center',
        'shadow-[var(--shadow-md)]',
        'transition-all duration-200 ease-in-out',
        'hover:-translate-y-0.5 hover:shadow-[var(--shadow-lg)]',
        className
      )}
    >
      {/* Icon container */}
      <div className="w-12 h-12 mx-auto mb-4 bg-[var(--color-secondary)] rounded-lg flex items-center justify-center">
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-[1.1rem] font-semibold text-[var(--color-primary)] leading-[1.4]">
        {title}
      </h3>

      {/* Bottom gradient bar */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1"
        style={{ background: gradient }}
      />
    </div>
  );
}

