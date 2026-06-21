"use client";

import { useState, useId, type ReactNode, type KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";

/* ============================================
   Type Definitions
   ============================================ */

export interface AccordionProps {
  /** Title text displayed in the header */
  title: string;
  /** Content to show/hide */
  children: ReactNode;
  /** Initial open state (default: false) */
  defaultOpen?: boolean;
  /** Disable interaction (default: false) */
  disabled?: boolean;
  /** Optional custom icon to replace the default circle indicator */
  icon?: ReactNode;
  /** Optional status text displayed on the right side */
  statusText?: string;
  /** Additional CSS classes for the container */
  className?: string;
  /** Custom ID for accessibility */
  id?: string;
  /** Animation speed variant */
  animationSpeed?: "fast" | "normal" | "slow" | "none";
}

export interface AccordionGroupProps {
  /** Multiple Accordion components */
  children: ReactNode;
  /** Additional CSS classes for the group container */
  className?: string;
}

/* ============================================
   Accordion Component
   ============================================ */

/**
 * Accordion - A collapsible section component with smooth animations
 *
 * @example
 * ```tsx
 * <Accordion title="Section 1" defaultOpen>
 *   <p>Content goes here</p>
 * </Accordion>
 * ```
 */
export function Accordion({
  title,
  children,
  defaultOpen = false,
  disabled = false,
  icon,
  statusText,
  className = "",
  id: customId,
  animationSpeed = "normal",
}: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const generatedId = useId();
  const id = customId || generatedId;
  const headerId = `${id}-header`;
  const contentId = `${id}-content`;

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleToggle();
    }
  };

  // Build class names
  const containerClasses = [
    "accordion",
    isOpen ? "accordion--open" : "",
    animationSpeed === "fast" ? "accordion--fast" : "",
    animationSpeed === "slow" ? "accordion--slow" : "",
    animationSpeed === "none" ? "accordion--no-animation" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={containerClasses}>
      <button
        id={headerId}
        className="accordion__header"
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        aria-expanded={isOpen}
        aria-controls={contentId}
        aria-disabled={disabled}
        type="button"
      >
        {/* Left Icon or Circle Indicator */}
        {icon ? (
          <div className="accordion__icon" aria-hidden="true">
            {icon}
          </div>
        ) : (
          <div className="accordion__circle" aria-hidden="true" />
        )}

        {/* Title */}
        <div className="accordion__title-container">
          <h3 className="accordion__title">{title}</h3>
        </div>

        {/* Optional Status Text */}
        {statusText && (
          <span className="accordion__status" aria-label={`Status: ${statusText}`}>
            {statusText}
          </span>
        )}

        {/* Chevron Icon */}
        <ChevronDown className="accordion__chevron" aria-hidden="true" />
      </button>

      {/* Content */}
      <div
        id={contentId}
        className="accordion__content-wrapper"
        role="region"
        aria-labelledby={headerId}
        aria-hidden={!isOpen}
      >
        <div className="accordion__content">{children}</div>
      </div>
    </div>
  );
}

Accordion.displayName = "Accordion";

/* ============================================
   AccordionGroup Component
   ============================================ */

/**
 * AccordionGroup - Container for multiple Accordion components
 * Adds separator lines between sections
 *
 * @example
 * ```tsx
 * <AccordionGroup>
 *   <Accordion title="Section 1">Content 1</Accordion>
 *   <Accordion title="Section 2">Content 2</Accordion>
 * </AccordionGroup>
 * ```
 */
export function AccordionGroup({ children, className = "" }: AccordionGroupProps) {
  const containerClasses = ["accordion-group", className].filter(Boolean).join(" ");

  return <div className={containerClasses}>{children}</div>;
}

AccordionGroup.displayName = "AccordionGroup";

/* ============================================
   Exports
   ============================================ */

export default Accordion;
