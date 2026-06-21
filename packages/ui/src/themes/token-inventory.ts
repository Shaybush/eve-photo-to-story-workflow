/**
 * Theme Token Inventory
 *
 * Defines the complete set of design tokens that a theme must (or can) provide.
 * Each property maps to a CSS variable used across the UI component library.
 */

// ─── Color Tokens ────────────────────────────────────────────────────────────

/**
 * Standard color scale with default, light, and dark variants.
 * Used for semantic status colors (success, warning, danger, info).
 */
export interface ColorScale {
  DEFAULT: string;
  light: string;
  dark: string;
}

/**
 * Extended color scale with foreground and hover states.
 * Used for primary colors that need text contrast and interactive states.
 */
export interface ColorScaleWithForeground extends ColorScale {
  foreground: string;
  hover: string;
}

/**
 * Grayscale palette from lightest (50) to darkest (950).
 * Provides 11 shades for backgrounds, borders, and text colors.
 */
export interface GrayScale {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  950: string;
}

/**
 * Semantic color tokens for common UI elements.
 * Maps abstract concepts (background, surface, text) to concrete color values.
 */
export interface SemanticColors {
  background: string;
  surface: string;
  border: string;
  borderLight: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textLight: string;
}

/**
 * Sidebar-specific color tokens.
 * Allows independent theming of sidebar components.
 */
export interface SidebarColors {
  bg: string;
  hover: string;
  border: string;
  text: string;
  textMuted: string;
}

/**
 * Complete color token set for a theme.
 * Includes all color categories needed across the component library.
 */
export interface ThemeColors {
  primary: ColorScaleWithForeground;
  secondary: Omit<ColorScaleWithForeground, 'foreground'>;
  white: string;
  dark: string;
  success: ColorScale;
  warning: ColorScale;
  danger: ColorScale;
  info: ColorScale;
  gray: GrayScale;
  semantic: SemanticColors;
  sidebar: SidebarColors;
}

// ─── Typography Tokens ───────────────────────────────────────────────────────

/**
 * Typography tokens for fonts, sizes, weights, and spacing.
 * Defines all text-related design tokens used in the component library.
 */
export interface ThemeTypography {
  fontFamily: string;
  sizes: {
    navbarLogo: string;
    navbarSubtitle: string;
    navLink: string;
    button: string;
    heroTitle: string;
    heroSubtitle: string;
  };
  weights: {
    normal: string;
    medium: string;
    semibold: string;
    bold: string;
  };
  lineHeights: {
    tight: string;
    normal: string;
  };
  letterSpacing: {
    tight: string;
    wide: string;
  };
}

// ─── Spacing Tokens ──────────────────────────────────────────────────────────

/**
 * Spacing scale for margins, padding, and gaps.
 * Provides consistent spacing values from extra-small to extra-large.
 */
export interface ThemeSpacing {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
}

// ─── Border Radius Tokens ────────────────────────────────────────────────────

/**
 * Border radius scale for rounded corners.
 * Includes predefined sizes and a 'full' option for pill-shaped elements.
 */
export interface ThemeRadius {
  button: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  full: string;
}

// ─── Shadow Tokens ───────────────────────────────────────────────────────────

/**
 * Box shadow tokens for elevation and focus states.
 * Provides depth perception and visual hierarchy.
 */
export interface ThemeShadows {
  navbar: string;
  buttonHover: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  focusRing: string;
}

// ─── Overlay & Ring Tokens ───────────────────────────────────────────────────

/**
 * Overlay and ring tokens for modals, focus states, and backgrounds.
 * Uses RGBA values for transparency effects.
 */
export interface ThemeOverlays {
  backdrop: string;
  light: string;
  primaryRing: string;
  dangerRing: string;
}

// ─── Complete Theme Token Set ────────────────────────────────────────────────

/** Complete set of all theme tokens. Main type used when creating or overriding themes. */
export interface ThemeTokens {
  colors: ThemeColors;
  typography: ThemeTypography;
  spacing: ThemeSpacing;
  radius: ThemeRadius;
  shadows: ThemeShadows;
  overlays: ThemeOverlays;
}

// ─── Utility: Deep Partial ───────────────────────────────────────────────────

/** Makes all properties (and nested properties) optional. Used for theme overrides. */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// ─── CSS Variable Name Mapping ───────────────────────────────────────────────

/** Maps ThemeTokens dot-notation paths to their CSS variable names. */
export const TOKEN_TO_CSS_VAR: Record<string, string> = {
  // Colors - Primary
  'colors.primary.DEFAULT': '--color-primary',
  'colors.primary.foreground': '--color-primary-foreground',
  'colors.primary.hover': '--color-primary-hover',
  'colors.primary.light': '--color-primary-light',
  'colors.primary.dark': '--color-primary-dark',

  // Colors - Secondary
  'colors.secondary.DEFAULT': '--color-secondary',
  'colors.secondary.hover': '--color-secondary-hover',
  'colors.secondary.light': '--color-secondary-light',
  'colors.secondary.dark': '--color-secondary-dark',

  // Colors - Base
  'colors.white': '--color-white',
  'colors.dark': '--color-dark',

  // Colors - Semantic status
  'colors.success.DEFAULT': '--color-success',
  'colors.success.light': '--color-success-light',
  'colors.success.dark': '--color-success-dark',
  'colors.warning.DEFAULT': '--color-warning',
  'colors.warning.light': '--color-warning-light',
  'colors.warning.dark': '--color-warning-dark',
  'colors.danger.DEFAULT': '--color-danger',
  'colors.danger.light': '--color-danger-light',
  'colors.danger.dark': '--color-danger-dark',
  'colors.info.DEFAULT': '--color-info',
  'colors.info.light': '--color-info-light',
  'colors.info.dark': '--color-info-dark',

  // Colors - Gray scale
  'colors.gray.50': '--color-gray-50',
  'colors.gray.100': '--color-gray-100',
  'colors.gray.200': '--color-gray-200',
  'colors.gray.300': '--color-gray-300',
  'colors.gray.400': '--color-gray-400',
  'colors.gray.500': '--color-gray-500',
  'colors.gray.600': '--color-gray-600',
  'colors.gray.700': '--color-gray-700',
  'colors.gray.800': '--color-gray-800',
  'colors.gray.900': '--color-gray-900',
  'colors.gray.950': '--color-gray-950',

  // Colors - Semantic UI
  'colors.semantic.background': '--background',
  'colors.semantic.surface': '--surface',
  'colors.semantic.border': '--border',
  'colors.semantic.borderLight': '--border-light',
  'colors.semantic.textPrimary': '--text-primary',
  'colors.semantic.textSecondary': '--text-secondary',
  'colors.semantic.textMuted': '--text-muted',
  'colors.semantic.textLight': '--text-light',

  // Colors - Sidebar
  'colors.sidebar.bg': '--sidebar-bg',
  'colors.sidebar.hover': '--sidebar-hover',
  'colors.sidebar.border': '--sidebar-border',
  'colors.sidebar.text': '--sidebar-text',
  'colors.sidebar.textMuted': '--sidebar-text-muted',

  // Shadows
  'shadows.navbar': '--shadow-navbar',
  'shadows.buttonHover': '--shadow-button-hover',
  'shadows.sm': '--shadow-sm',
  'shadows.md': '--shadow-md',
  'shadows.lg': '--shadow-lg',
  'shadows.xl': '--shadow-xl',
  'shadows.focusRing': '--shadow-focus-ring',

  // Spacing
  'spacing.xs': '--spacing-xs',
  'spacing.sm': '--spacing-sm',
  'spacing.md': '--spacing-md',
  'spacing.lg': '--spacing-lg',
  'spacing.xl': '--spacing-xl',
  'spacing.2xl': '--spacing-2xl',

  // Typography
  'typography.fontFamily': '--font-family-inter',
  'typography.sizes.navbarLogo': '--text-navbar-logo',
  'typography.sizes.navbarSubtitle': '--text-navbar-subtitle',
  'typography.sizes.navLink': '--text-nav-link',
  'typography.sizes.button': '--text-button',
  'typography.sizes.heroTitle': '--text-hero-title',
  'typography.sizes.heroSubtitle': '--text-hero-subtitle',
  'typography.weights.normal': '--font-weight-normal',
  'typography.weights.medium': '--font-weight-medium',
  'typography.weights.semibold': '--font-weight-semibold',
  'typography.weights.bold': '--font-weight-bold',
  'typography.lineHeights.tight': '--line-height-tight',
  'typography.lineHeights.normal': '--line-height-normal',
  'typography.letterSpacing.tight': '--letter-spacing-tight',
  'typography.letterSpacing.wide': '--letter-spacing-wide',

  // Border Radius
  'radius.button': '--radius-button',
  'radius.sm': '--radius-sm',
  'radius.md': '--radius-md',
  'radius.lg': '--radius-lg',
  'radius.xl': '--radius-xl',
  'radius.full': '--radius-full',

  // Overlays & Rings
  'overlays.backdrop': '--overlay-backdrop',
  'overlays.light': '--overlay-light',
  'overlays.primaryRing': '--ring-primary',
  'overlays.dangerRing': '--ring-danger',
};

/** All CSS variable names that a valid theme must define. Derived from TOKEN_TO_CSS_VAR values. */
export const REQUIRED_CSS_VARIABLES = Object.values(TOKEN_TO_CSS_VAR);
