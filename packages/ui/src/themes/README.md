# Theme System Documentation

A flexible, type-safe theming system for the UI component library. Define custom themes using CSS variables or TypeScript, with built-in validation and preset options.

## Overview

The theming system provides:

- **76 CSS variables** covering colors, typography, spacing, shadows, and radii
- **Two built-in presets**: default and minimal
- **Multiple creation methods**: CSS files, template copying, or programmatic generation
- **Type-safe validation** to ensure theme completeness
- **Dynamic theme switching** via `data-theme` attribute

## Quick Start

Import the default theme in your application:

```typescript
import '@eve-voice-agent/ui/themes/presets/default.css';
```

Or in CSS:

```css
@import '@eve-voice-agent/ui/themes/presets/default.css';
```

## Using a Preset

### Default Theme

The original design system with blue primary colors, standard spacing, and subtle shadows.

```typescript
import '@eve-voice-agent/ui/themes/presets/default.css';
```

### Minimal Theme

A stripped-down theme with neutral slate colors, tighter spacing, and system fonts.

```typescript
import '@eve-voice-agent/ui/themes/presets/minimal.css';
```

## Creating a Custom Theme

### Option A: Copy the Template

The fastest way to create a complete custom theme.

1. Copy the template file:
   ```bash
   cp packages/ui/src/themes/template.css packages/ui/src/themes/presets/my-theme.css
   ```

2. Fill in all empty values with your design tokens:
   ```css
   :root {
     --color-primary: #ff6b6b;
     --color-primary-foreground: #ffffff;
     /* ... fill in remaining 74 variables */
   }
   ```

3. Import your theme:
   ```typescript
   import '@eve-voice-agent/ui/themes/presets/my-theme.css';
   ```

### Option B: Modify an Existing Preset

Start from a preset and change only what you need.

1. Copy a preset:
   ```bash
   cp packages/ui/src/themes/presets/default.css packages/ui/src/themes/presets/my-theme.css
   ```

2. Modify specific values:
   ```css
   :root {
     --color-primary: #8b5cf6;
     --color-primary-hover: #7c3aed;
     /* Keep all other values from default */
   }
   ```

3. Import your theme:
   ```typescript
   import '@eve-voice-agent/ui/themes/presets/my-theme.css';
   ```

### Option C: Programmatic Theme Creation

Use `createTheme()` to generate themes dynamically with TypeScript.

```typescript
import { createTheme } from '@eve-voice-agent/ui/themes/create-theme';

const darkTheme = createTheme('dark', {
  colors: {
    primary: { 
      DEFAULT: '#60a5fa',
      hover: '#3b82f6',
      light: '#93c5fd',
      dark: '#2563eb',
      foreground: '#000000'
    },
    semantic: { 
      background: '#111827',
      surface: '#1f2937',
      textPrimary: '#f9fafb',
      textSecondary: '#d1d5db'
    },
  },
  shadows: {
    navbar: '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
  }
});

// Inject into page
const style = document.createElement('style');
style.textContent = darkTheme;
document.head.appendChild(style);
```

The function automatically merges your overrides with default values, ensuring completeness.

## Token Reference Table

### Colors: Primary

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `--color-primary` | Main brand color for primary actions | `#083763` |
| `--color-primary-foreground` | Text color on primary backgrounds | `#FFFFFF` |
| `--color-primary-hover` | Hover state for primary elements | `#0a4578` |
| `--color-primary-light` | Lighter variant of primary | `#1a5a8a` |
| `--color-primary-dark` | Darker variant of primary | `#062d52` |

### Colors: Secondary

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `--color-secondary` | Secondary brand color for accents | `#CFE1F3` |
| `--color-secondary-hover` | Hover state for secondary elements | `#b8d4ed` |
| `--color-secondary-light` | Lighter variant of secondary | `#e3f0f9` |
| `--color-secondary-dark` | Darker variant of secondary | `#a8c7e0` |

### Colors: Base

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `--color-white` | Pure white for backgrounds | `#FFFFFF` |
| `--color-dark` | Dark color for text | `#262626` |

### Colors: Status

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `--color-success` | Success state (green) | `#10b981` |
| `--color-success-light` | Light success variant | `#d1fae5` |
| `--color-success-dark` | Dark success variant | `#047857` |
| `--color-warning` | Warning state (orange) | `#f59e0b` |
| `--color-warning-light` | Light warning variant | `#fef3c7` |
| `--color-warning-dark` | Dark warning variant | `#d97706` |
| `--color-danger` | Danger/error state (red) | `#ef4444` |
| `--color-danger-light` | Light danger variant | `#fee2e2` |
| `--color-danger-dark` | Dark danger variant | `#dc2626` |
| `--color-info` | Info state (blue) | `#3b82f6` |
| `--color-info-light` | Light info variant | `#dbeafe` |
| `--color-info-dark` | Dark info variant | `#2563eb` |

### Colors: Gray Scale

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `--color-gray-50` | Lightest gray | `#f9fafb` |
| `--color-gray-100` | Very light gray | `#f3f4f6` |
| `--color-gray-200` | Light gray | `#e5e7eb` |
| `--color-gray-300` | Medium light gray | `#d1d5db` |
| `--color-gray-400` | Medium gray | `#9ca3af` |
| `--color-gray-500` | True middle gray | `#6b7280` |
| `--color-gray-600` | Medium dark gray | `#4b5563` |
| `--color-gray-700` | Dark gray | `#374151` |
| `--color-gray-800` | Very dark gray | `#1f2937` |
| `--color-gray-900` | Darkest gray | `#111827` |
| `--color-gray-950` | Nearly black | `#030712` |

### Colors: Semantic

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `--background` | Main page background | `var(--color-gray-50)` |
| `--surface` | Card and surface backgrounds | `var(--color-white)` |
| `--border` | Default border color | `var(--color-gray-200)` |
| `--border-light` | Lighter border variant | `var(--color-gray-100)` |
| `--text-primary` | Primary text color | `var(--color-dark)` |
| `--text-secondary` | Secondary/subdued text | `var(--color-gray-500)` |
| `--text-muted` | Muted/placeholder text | `var(--color-gray-400)` |
| `--text-light` | Light text for dark backgrounds | `var(--color-white)` |

### Colors: Sidebar

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `--sidebar-bg` | Sidebar background | `var(--color-white)` |
| `--sidebar-hover` | Sidebar item hover background | `var(--color-gray-50)` |
| `--sidebar-border` | Sidebar border | `var(--border)` |
| `--sidebar-text` | Sidebar primary text | `var(--text-primary)` |
| `--sidebar-text-muted` | Sidebar muted text | `var(--text-secondary)` |

### Shadows

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `--shadow-navbar` | Navigation bar shadow | `0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)` |
| `--shadow-button-hover` | Button hover state shadow | `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)` |
| `--shadow-sm` | Small shadow | `0 1px 2px 0 rgba(0, 0, 0, 0.05)` |
| `--shadow-md` | Medium shadow | `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)` |
| `--shadow-lg` | Large shadow | `0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)` |
| `--shadow-xl` | Extra large shadow | `0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)` |
| `--shadow-focus-ring` | Focus ring for accessibility | `0 0 0 4px rgba(8, 55, 99, 0.2)` |

### Overlays & Rings

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `--overlay-backdrop` | Modal/dialog backdrop | `rgba(17, 24, 39, 0.75)` |
| `--overlay-light` | Light overlay for loading states | `rgba(255, 255, 255, 0.8)` |
| `--ring-primary` | Primary focus ring background | `rgba(8, 55, 99, 0.1)` |
| `--ring-danger` | Danger focus ring background | `rgba(239, 68, 68, 0.1)` |

### Spacing

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `--spacing-xs` | Extra small (4px) | `0.25rem` |
| `--spacing-sm` | Small (8px) | `0.5rem` |
| `--spacing-md` | Medium (16px) | `1rem` |
| `--spacing-lg` | Large (24px) | `1.5rem` |
| `--spacing-xl` | Extra large (32px) | `2rem` |
| `--spacing-2xl` | 2X large (48px) | `3rem` |

### Typography: Font Family

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `--font-family-inter` | Primary font with fallbacks | `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif` |

### Typography: Sizes

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `--text-navbar-logo` | Logo text size | `1.5rem` |
| `--text-navbar-subtitle` | Subtitle in navbar | `0.75rem` |
| `--text-nav-link` | Navigation link size | `0.9375rem` |
| `--text-button` | Button text size | `0.9375rem` |
| `--text-hero-title` | Hero section title | `3rem` |
| `--text-hero-subtitle` | Hero section subtitle | `1.25rem` |

### Typography: Weights

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `--font-weight-normal` | Regular weight | `400` |
| `--font-weight-medium` | Medium weight | `500` |
| `--font-weight-semibold` | Semibold weight | `600` |
| `--font-weight-bold` | Bold weight | `700` |

### Typography: Line Heights

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `--line-height-tight` | Tight line height for headings | `1.2` |
| `--line-height-normal` | Normal line height for body | `1.5` |

### Typography: Letter Spacing

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `--letter-spacing-tight` | Tight tracking | `-0.025em` |
| `--letter-spacing-wide` | Wide tracking | `0.1em` |

### Border Radius

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `--radius-button` | Button border radius | `0.5rem` |
| `--radius-sm` | Small radius | `0.25rem` |
| `--radius-md` | Medium radius | `0.375rem` |
| `--radius-lg` | Large radius | `0.5rem` |
| `--radius-xl` | Extra large radius | `0.75rem` |
| `--radius-full` | Fully rounded (pills/circles) | `9999px` |

## Theme Switching

Use the `data-theme` attribute for dynamic theme switching per route or section.

### Per-Route Theming

```typescript
// app/layout.tsx
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body data-theme="default">
        {children}
      </body>
    </html>
  );
}

// app/admin/layout.tsx
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div data-theme="minimal">
      {children}
    </div>
  );
}
```

### Per-Section Theming

```typescript
export function DashboardPage() {
  return (
    <div>
      <section data-theme="default">
        <h1>Main Dashboard</h1>
        {/* Uses default theme */}
      </section>
      
      <section data-theme="minimal">
        <h2>Analytics</h2>
        {/* Uses minimal theme */}
      </section>
    </div>
  );
}
```

### Dynamic Theme Switching

```typescript
'use client';

import { useState } from 'react';

export function ThemeToggle() {
  const [theme, setTheme] = useState<'default' | 'minimal'>('default');

  const toggleTheme = () => {
    const newTheme = theme === 'default' ? 'minimal' : 'default';
    setTheme(newTheme);
    document.body.setAttribute('data-theme', newTheme);
  };

  return (
    <button onClick={toggleTheme}>
      Switch to {theme === 'default' ? 'Minimal' : 'Default'} Theme
    </button>
  );
}
```

## Validation

Use `validateTheme()` to check custom themes for completeness during development.

```typescript
import { validateTheme, formatValidationReport } from '@eve-voice-agent/ui/themes/validate-theme';
import { readFileSync } from 'fs';

const customThemeCss = readFileSync('./my-theme.css', 'utf-8');
const result = validateTheme(customThemeCss);

if (!result.valid) {
  console.log(formatValidationReport(result));
}
```

### Validation Output Example

```
═══════════════════════════════════════════════════════════
  THEME VALIDATION REPORT
═══════════════════════════════════════════════════════════

Status: ✗ INVALID
Coverage: 92% (70/76 variables)

Missing Variables (6):
─────────────────────────────────────────────────────────
  ✗ --shadow-focus-ring
  ✗ --overlay-backdrop
  ✗ --overlay-light
  ✗ --ring-primary
  ✗ --ring-danger
  ✗ --radius-full

Category Breakdown:
─────────────────────────────────────────────────────────
  ✓ Colors: 50/50 (100%)
  ✗ Shadows: 6/7 (86%)
      - --shadow-focus-ring
  ✗ Overlays: 0/4 (0%)
      - --overlay-backdrop
      - --overlay-light
      - --ring-primary
      - --ring-danger
  ✓ Spacing: 6/6 (100%)
  ✓ Typography: 13/13 (100%)
  ✗ Border Radius: 5/6 (83%)
      - --radius-full

═══════════════════════════════════════════════════════════
```

## Available Presets

### Default

**File**: `@eve-voice-agent/ui/themes/presets/default.css`

The original design system theme featuring:
- Blue primary color (`#083763`)
- Light blue secondary color (`#CFE1F3`)
- Standard spacing scale
- Moderate shadows
- Inter font family with fallbacks

Best for: Professional applications, dashboards, enterprise UIs

### Minimal

**File**: `@eve-voice-agent/ui/themes/presets/minimal.css`

A stripped-down theme featuring:
- Neutral slate primary (`#334155`)
- Subtle secondary colors
- Tighter spacing (reduced by ~25%)
- Lighter shadows
- System font stack (no web fonts)
- Smaller border radii

Best for: Content-focused apps, minimalist designs, documentation sites

## TypeScript Types

All theme tokens are fully typed for IDE autocomplete and type safety.

```typescript
import type { ThemeTokens, DeepPartial } from '@eve-voice-agent/ui/themes/token-inventory';

// Full theme type
const myTheme: ThemeTokens = {
  colors: { /* ... */ },
  typography: { /* ... */ },
  spacing: { /* ... */ },
  radius: { /* ... */ },
  shadows: { /* ... */ },
  overlays: { /* ... */ }
};

// Partial overrides
const themeOverrides: DeepPartial<ThemeTokens> = {
  colors: {
    primary: { DEFAULT: '#ff6b6b' }
  }
};
```
