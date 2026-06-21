import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';

type ModalSize = 'sm' | 'md' | 'lg' | 'xl';
type ModalAnimation = 'slide' | 'fade' | 'scale' | 'none';
type AnimationDuration = 'fast' | 'normal' | 'slow';
type AnimationEasing = 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'bounce';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  /** Accessibility */
  title?: ReactNode; // shown to screen readers & optionally rendered visually (string or JSX)
  ariaDescription?: string;
  /** UX */
  size?: ModalSize; // width presets
  fullscreen?: boolean; // full viewport modal
  showCloseButton?: boolean; // default true
  closeOnOverlayClick?: boolean; // default true
  initialFocusRef?: RefObject<HTMLElement>; // focus a specific element on open
  className?: string; // extra classes for the panel
  titleClassName?: string; // extra classes for the title container
  /** Animation */
  animation?: ModalAnimation; // animation type
  animationDuration?: AnimationDuration; // animation duration
  animationEasing?: AnimationEasing; // animation timing function
}

const sizeClasses: Record<ModalSize, string> = {
  sm: 'modal-sm',
  md: 'modal-md',
  lg: 'modal-lg',
  xl: 'modal-xl',
};

const animationClasses: Record<ModalAnimation, string> = {
  slide: 'modal-slide',
  fade: 'modal-fade',
  scale: 'modal-scale',
  none: 'modal-no-animation',
};

const durationClasses: Record<AnimationDuration, string> = {
  fast: 'modal-duration-fast',
  normal: 'modal-duration-normal',
  slow: 'modal-duration-slow',
};

const easingClasses: Record<AnimationEasing, string> = {
  linear: 'modal-ease-linear',
  'ease-in': 'modal-ease-in',
  'ease-out': 'modal-ease-out',
  'ease-in-out': 'modal-ease-in-out',
  bounce: 'modal-ease-bounce',
};

function useLockBodyScroll(lock: boolean) {
  useEffect(() => {
    if (!lock) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [lock]);
}

export default function Modal({
  isOpen,
  onClose,
  children,
  title,
  ariaDescription,
  size = 'lg',
  fullscreen = false,
  showCloseButton = true,
  closeOnOverlayClick = true,
  initialFocusRef,
  className = '',
  titleClassName = '',
  animation = 'slide',
  animationDuration = 'normal',
  animationEasing = 'ease-out',
}: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  // Handle animation states
  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      // Small delay to ensure DOM is ready for animation
      const timer = setTimeout(() => setIsVisible(true), 10);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
      // Wait for exit animation to complete before unmounting
      const duration =
        animationDuration === 'fast' ? 150 : animationDuration === 'slow' ? 500 : 300;
      const timer = setTimeout(() => setShouldRender(false), duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, animationDuration]);

  // Lock scroll when open
  useLockBodyScroll(isOpen);

  // Manage focus on open/close
  useEffect(() => {
    if (!isOpen) return;
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const focusTarget =
      initialFocusRef?.current ??
      panelRef.current?.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
    focusTarget?.focus();
    return () => {
      // restore focus on close
      previouslyFocused.current?.focus?.();
    };
  }, [isOpen, initialFocusRef]);

  // Trap focus & handle ESC
  useEffect(() => {
    if (!isOpen) return;
    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables || focusables.length === 0) return;
        const list = Array.from(focusables).filter((el) => !el.hasAttribute('disabled'));
        if (list.length === 0) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  }, [isOpen, onClose]);

  if (!shouldRender) return null;

  const labelId = title ? 'modal-title' : undefined;
  const descriptionId = ariaDescription ? 'modal-description' : undefined;

  // Build animation classes
  const animationClass = animation !== 'none' ? animationClasses[animation] : '';
  const durationClass = durationClasses[animationDuration];
  const easingClass = easingClasses[animationEasing];
  const stateClass = isVisible
    ? animation !== 'none'
      ? `${animationClass}-enter-active`
      : 'modal-no-animation'
    : animation !== 'none'
      ? `${animationClass}-enter`
      : 'modal-no-animation';

  const overlayStateClass = isVisible ? 'modal-overlay-enter-active' : 'modal-overlay-enter';

  const panelClasses = [
    'modal-panel',
    fullscreen ? 'modal-fullscreen' : sizeClasses[size],
    animationClass,
    durationClass,
    easingClass,
    stateClass,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <div
      ref={overlayRef}
      className={`modal-overlay ${overlayStateClass} ${durationClass} modal-ease-out`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelId}
      aria-describedby={descriptionId}
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => {
        e.stopPropagation();
        // Close only when clicking the backdrop (not children)
        if (!closeOnOverlayClick) return;
        if (e.target === overlayRef.current) onClose();
      }}
    >
      <div ref={panelRef} className={panelClasses}>
        <div className="flex justify-between items-start mb-2 gap-2">
          <div className={titleClassName || undefined}>
            {title && (
              <h2 id={labelId} className="modal-title">
                {title}
              </h2>
            )}
            {ariaDescription && (
              <p id={descriptionId} className="modal-description">
                {ariaDescription}
              </p>
            )}
          </div>

          {showCloseButton && (
            <button onClick={onClose} aria-label="Close modal" className="modal-close-btn flex-shrink-0">
              <span aria-hidden className="modal-close-icon text-primary">
                ×
              </span>
            </button>
          )}
        </div>

        {children}
      </div>
    </div>
  );

  // Render in a portal to avoid stacking/context issues
  const portalRoot = document.getElementById('modal-root') ?? document.body;
  return createPortal(content, portalRoot);
}
