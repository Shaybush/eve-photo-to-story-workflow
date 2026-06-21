/**
 * Theme Contract
 *
 * Defines the complete list of required CSS variable names that any valid theme must provide.
 * Groups variables by category for validation and documentation.
 */

/** Theme contract category names. */
export type ThemeContractCategory =
  | 'colors'
  | 'typography'
  | 'spacing'
  | 'radius'
  | 'shadows'
  | 'overlays';

/** Complete list of required CSS variables organized by category. Source of truth for theme validation. */
export const THEME_CONTRACT = {
  colors: [
    // Primary (5)
    '--color-primary',
    '--color-primary-foreground',
    '--color-primary-hover',
    '--color-primary-light',
    '--color-primary-dark',
    
    // Secondary (4)
    '--color-secondary',
    '--color-secondary-hover',
    '--color-secondary-light',
    '--color-secondary-dark',
    
    // Base colors (2)
    '--color-white',
    '--color-dark',
    
    // Semantic status colors (12)
    '--color-success',
    '--color-success-light',
    '--color-success-dark',
    '--color-warning',
    '--color-warning-light',
    '--color-warning-dark',
    '--color-danger',
    '--color-danger-light',
    '--color-danger-dark',
    '--color-info',
    '--color-info-light',
    '--color-info-dark',
    
    // Gray scale (11)
    '--color-gray-50',
    '--color-gray-100',
    '--color-gray-200',
    '--color-gray-300',
    '--color-gray-400',
    '--color-gray-500',
    '--color-gray-600',
    '--color-gray-700',
    '--color-gray-800',
    '--color-gray-900',
    '--color-gray-950',
    
    // Semantic UI (8)
    '--background',
    '--surface',
    '--border',
    '--border-light',
    '--text-primary',
    '--text-secondary',
    '--text-muted',
    '--text-light',
    
    // Sidebar (5)
    '--sidebar-bg',
    '--sidebar-hover',
    '--sidebar-border',
    '--sidebar-text',
    '--sidebar-text-muted',
  ] as const,

  typography: [
    // Font family (1)
    '--font-family-inter',
    
    // Text sizes (6)
    '--text-navbar-logo',
    '--text-navbar-subtitle',
    '--text-nav-link',
    '--text-button',
    '--text-hero-title',
    '--text-hero-subtitle',
    
    // Font weights (4)
    '--font-weight-normal',
    '--font-weight-medium',
    '--font-weight-semibold',
    '--font-weight-bold',
    
    // Line heights (2)
    '--line-height-tight',
    '--line-height-normal',
    
    // Letter spacing (2)
    '--letter-spacing-tight',
    '--letter-spacing-wide',
  ] as const,

  spacing: [
    '--spacing-xs',
    '--spacing-sm',
    '--spacing-md',
    '--spacing-lg',
    '--spacing-xl',
    '--spacing-2xl',
  ] as const,

  radius: [
    '--radius-button',
    '--radius-sm',
    '--radius-md',
    '--radius-lg',
    '--radius-xl',
    '--radius-full',
  ] as const,

  shadows: [
    '--shadow-navbar',
    '--shadow-button-hover',
    '--shadow-sm',
    '--shadow-md',
    '--shadow-lg',
    '--shadow-xl',
    '--shadow-focus-ring',
  ] as const,

  overlays: [
    '--overlay-backdrop',
    '--overlay-light',
    '--ring-primary',
    '--ring-danger',
  ] as const,
} as const;

// ─── Utility Functions ───────────────────────────────────────────────────────

/** Returns all required CSS variables for a specific category. */
export function getContractByCategory(category: ThemeContractCategory): readonly string[] {
  return THEME_CONTRACT[category];
}

/** Returns all category names in the theme contract. */
export function getAllCategories(): ThemeContractCategory[] {
  return Object.keys(THEME_CONTRACT) as ThemeContractCategory[];
}
