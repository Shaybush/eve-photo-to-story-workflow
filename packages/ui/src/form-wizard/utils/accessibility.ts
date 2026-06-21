/**
 * Accessibility utility functions for the form-wizard
 */

/**
 * Announces content to screen readers
 */
export function announceToScreenReader(message: string, priority: 'polite' | 'assertive' = 'polite'): void {
  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', priority);
  announcer.setAttribute('aria-atomic', 'true');
  announcer.className = 'sr-only wizard-announcer';
  announcer.textContent = message;

  document.body.appendChild(announcer);

  // Remove after announcement
  setTimeout(() => {
    document.body.removeChild(announcer);
  }, 1000);
}

/**
 * Manages focus for step transitions
 */
export class FocusManager {
  private lastFocusedElement: HTMLElement | null = null;
  private focusableSelectors = [
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    'a[href]',
    '[tabindex]:not([tabindex="-1"])',
    '[role="button"]:not([disabled])',
  ].join(',');

  /**
   * Store the currently focused element
   */
  storeFocus(): void {
    this.lastFocusedElement = document.activeElement as HTMLElement;
  }

  /**
   * Restore focus to the previously focused element
   */
  restoreFocus(): void {
    if (this.lastFocusedElement && document.contains(this.lastFocusedElement)) {
      this.lastFocusedElement.focus();
    }
  }

  /**
   * Focus the first focusable element in a container
   */
  focusFirst(container: HTMLElement): boolean {
    const focusableElements = container.querySelectorAll(this.focusableSelectors);
    const firstElement = focusableElements[0] as HTMLElement;

    if (firstElement) {
      firstElement.focus();
      return true;
    }
    return false;
  }

  /**
   * Focus a specific element with error handling
   */
  focusElement(element: HTMLElement | string, fallbackContainer?: HTMLElement): boolean {
    try {
      let targetElement: HTMLElement | null = null;

      if (typeof element === 'string') {
        targetElement = document.querySelector(element);
      } else {
        targetElement = element;
      }

      if (targetElement && this.isElementFocusable(targetElement)) {
        targetElement.focus();
        return true;
      }

      // Fallback to first focusable element in container
      if (fallbackContainer) {
        return this.focusFirst(fallbackContainer);
      }

      return false;
    } catch (error) {
      console.error('Focus management error:', error);
      return false;
    }
  }

  /**
   * Check if an element is focusable
   */
  private isElementFocusable(element: HTMLElement): boolean {
    if (!element || element.hidden) return false;
    if (element.hasAttribute('disabled')) return false;
    if (element.hasAttribute('tabindex') && element.getAttribute('tabindex') === '-1') return false;

    const style = window.getComputedStyle(element);
    if (style.display === 'none' || style.visibility === 'hidden') return false;

    return true;
  }

  /**
   * Get all focusable elements in a container
   */
  getFocusableElements(container: HTMLElement): HTMLElement[] {
    const elements = container.querySelectorAll(this.focusableSelectors);
    return Array.from(elements)
      .filter(el => this.isElementFocusable(el as HTMLElement)) as HTMLElement[];
  }

  /**
   * Create a focus trap within a container
   */
  createFocusTrap(container: HTMLElement): () => void {
    const focusableElements = this.getFocusableElements(container);
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;

      if (event.shiftKey) {
        // Shift+Tab: move to previous element
        if (document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        }
      } else {
        // Tab: move to next element
        if (document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };

    container.addEventListener('keydown', handleKeyDown);

    // Return cleanup function
    return () => {
      container.removeEventListener('keydown', handleKeyDown);
    };
  }
}

/**
 * ARIA helpers
 */
export function setAriaExpanded(element: HTMLElement, expanded: boolean): void {
  element.setAttribute('aria-expanded', String(expanded));
}

export function setAriaSelected(element: HTMLElement, selected: boolean): void {
  element.setAttribute('aria-selected', String(selected));
}

export function setAriaChecked(element: HTMLElement, checked: boolean): void {
  element.setAttribute('aria-checked', String(checked));
}

export function setAriaPressed(element: HTMLElement, pressed: boolean): void {
  element.setAttribute('aria-pressed', String(pressed));
}

export function setAriaCurrent(element: HTMLElement, current: string | null): void {
  if (current) {
    element.setAttribute('aria-current', current);
  } else {
    element.removeAttribute('aria-current');
  }
}

export function setAriaLabel(element: HTMLElement, label: string): void {
  element.setAttribute('aria-label', label);
}

export function setAriaDescribedBy(element: HTMLElement, ids: string[]): void {
  if (ids.length > 0) {
    element.setAttribute('aria-describedby', ids.join(' '));
  } else {
    element.removeAttribute('aria-describedby');
  }
}

export function setAriaLabelledBy(element: HTMLElement, ids: string[]): void {
  if (ids.length > 0) {
    element.setAttribute('aria-labelledby', ids.join(' '));
  } else {
    element.removeAttribute('aria-labelledby');
  }
}

/**
 * Keyboard navigation helpers
 */
export function handleArrowNavigation(
  event: KeyboardEvent,
  elements: HTMLElement[],
  currentIndex: number,
  options: {
    loop?: boolean;
    vertical?: boolean;
    horizontal?: boolean;
  } = {}
): number | null {
  const { loop = true, vertical = true, horizontal = true } = options;
  let newIndex = currentIndex;

  switch (event.key) {
    case 'ArrowDown':
      if (vertical) {
        event.preventDefault();
        newIndex = currentIndex + 1;
        if (newIndex >= elements.length) {
          newIndex = loop ? 0 : elements.length - 1;
        }
      }
      break;

    case 'ArrowUp':
      if (vertical) {
        event.preventDefault();
        newIndex = currentIndex - 1;
        if (newIndex < 0) {
          newIndex = loop ? elements.length - 1 : 0;
        }
      }
      break;

    case 'ArrowRight':
      if (horizontal) {
        event.preventDefault();
        newIndex = currentIndex + 1;
        if (newIndex >= elements.length) {
          newIndex = loop ? 0 : elements.length - 1;
        }
      }
      break;

    case 'ArrowLeft':
      if (horizontal) {
        event.preventDefault();
        newIndex = currentIndex - 1;
        if (newIndex < 0) {
          newIndex = loop ? elements.length - 1 : 0;
        }
      }
      break;

    case 'Home':
      event.preventDefault();
      newIndex = 0;
      break;

    case 'End':
      event.preventDefault();
      newIndex = elements.length - 1;
      break;

    default:
      return null;
  }

  return newIndex !== currentIndex ? newIndex : null;
}

/**
 * Error message helpers
 */
export function createErrorId(fieldName: string): string {
  return `${fieldName}-error`;
}

export function associateErrorWithField(field: HTMLElement, errorId: string): void {
  const currentDescribedBy = field.getAttribute('aria-describedby');
  const describedByIds = currentDescribedBy ? currentDescribedBy.split(' ') : [];

  if (!describedByIds.includes(errorId)) {
    describedByIds.push(errorId);
    setAriaDescribedBy(field, describedByIds);
  }
}

export function removeErrorFromField(field: HTMLElement, errorId: string): void {
  const currentDescribedBy = field.getAttribute('aria-describedby');
  if (currentDescribedBy) {
    const describedByIds = currentDescribedBy.split(' ').filter(id => id !== errorId);
    setAriaDescribedBy(field, describedByIds);
  }
}

/**
 * Live region helpers
 */
export function createLiveRegion(id: string, type: 'polite' | 'assertive' = 'polite'): HTMLElement {
  let liveRegion = document.getElementById(id);

  if (!liveRegion) {
    liveRegion = document.createElement('div');
    liveRegion.id = id;
    liveRegion.setAttribute('aria-live', type);
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    document.body.appendChild(liveRegion);
  }

  return liveRegion;
}

export function updateLiveRegion(id: string, message: string): void {
  const liveRegion = document.getElementById(id);
  if (liveRegion) {
    liveRegion.textContent = message;
  }
}

/**
 * Reduced motion helpers
 */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function respectReducedMotion<T>(
  normalValue: T,
  reducedValue: T,
  checkPreference = true
): T {
  return checkPreference && prefersReducedMotion() ? reducedValue : normalValue;
}

/**
 * High contrast mode helpers
 */
export function prefersHighContrast(): boolean {
  return window.matchMedia('(prefers-contrast: high)').matches;
}

/**
 * Screen reader detection
 */
export function isScreenReaderActive(): boolean {
  // This is a simplified detection - actual detection is complex
  return window.navigator.userAgent.includes('NVDA') ||
         window.navigator.userAgent.includes('JAWS') ||
         window.navigator.userAgent.includes('VoiceOver') ||
         document.body.classList.contains('screen-reader-text');
}

/**
 * Utility class for managing step announcements
 */
export class StepAnnouncer {
  private liveRegionId = 'wizard-step-announcer';

  constructor() {
    createLiveRegion(this.liveRegionId, 'polite');
  }

  announceStepChange(stepTitle: string, stepNumber: number, totalSteps: number): void {
    const message = `Step ${stepNumber} of ${totalSteps}: ${stepTitle}`;
    updateLiveRegion(this.liveRegionId, message);
  }

  announceValidationError(errors: string[]): void {
    const errorCount = errors.length;
    const message = errorCount === 1
      ? `1 error found: ${errors[0]}`
      : `${errorCount} errors found. Please review and correct the highlighted fields.`;

    announceToScreenReader(message, 'assertive');
  }

  announceLoading(message = 'Loading'): void {
    updateLiveRegion(this.liveRegionId, message);
  }

  announceCompletion(): void {
    announceToScreenReader('Form completed successfully', 'assertive');
  }
}
