/**
 * Theme Creation Utility
 *
 * Generates complete CSS themes from partial token overrides.
 * Create custom themes by specifying only the values you want to change.
 */

import type { ThemeTokens, DeepPartial } from './token-inventory';
import { TOKEN_TO_CSS_VAR } from './token-inventory';

/** Default token values matching the default.css preset. */
export const DEFAULT_TOKENS: ThemeTokens = {
	colors: {
		primary: {
			DEFAULT: '#1e1e1e',
			foreground: '#FFFFFF',
			hover: '#0a4578',
			light: '#1a5a8a',
			dark: '#062d52',
		},
		secondary: {
			DEFAULT: '#CFE1F3',
			hover: '#b8d4ed',
			light: '#e3f0f9',
			dark: '#a8c7e0',
		},
		white: '#FFFFFF',
		dark: '#262626',
		success: {
			DEFAULT: '#10b981',
			light: '#d1fae5',
			dark: '#047857',
		},
		warning: {
			DEFAULT: '#f59e0b',
			light: '#fef3c7',
			dark: '#d97706',
		},
		danger: {
			DEFAULT: '#ef4444',
			light: '#fee2e2',
			dark: '#dc2626',
		},
		info: {
			DEFAULT: '#3b82f6',
			light: '#dbeafe',
			dark: '#2563eb',
		},
		gray: {
			50: '#f9fafb',
			100: '#f3f4f6',
			200: '#e5e7eb',
			300: '#d1d5db',
			400: '#9ca3af',
			500: '#6b7280',
			600: '#4b5563',
			700: '#374151',
			800: '#1f2937',
			900: '#111827',
			950: '#030712',
		},
		semantic: {
			background: '#f9fafb', // gray-50
			surface: '#FFFFFF', // white
			border: '#e5e7eb', // gray-200
			borderLight: '#f3f4f6', // gray-100
			textPrimary: '#262626', // dark
			textSecondary: '#6b7280', // gray-500
			textMuted: '#9ca3af', // gray-400
			textLight: '#FFFFFF', // white
		},
		sidebar: {
			bg: '#FFFFFF', // white
			hover: '#f9fafb', // gray-50
			border: '#e5e7eb', // gray-200
			text: '#262626', // dark
			textMuted: '#6b7280', // gray-500
		},
	},
	typography: {
		fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
		sizes: {
			navbarLogo: '1.5rem',
			navbarSubtitle: '0.75rem',
			navLink: '0.9375rem',
			button: '0.9375rem',
			heroTitle: '3rem',
			heroSubtitle: '1.25rem',
		},
		weights: {
			normal: '400',
			medium: '500',
			semibold: '600',
			bold: '700',
		},
		lineHeights: {
			tight: '1.2',
			normal: '1.5',
		},
		letterSpacing: {
			tight: '-0.025em',
			wide: '0.1em',
		},
	},
	spacing: {
		xs: '0.25rem',
		sm: '0.5rem',
		md: '1rem',
		lg: '1.5rem',
		xl: '2rem',
		'2xl': '3rem',
	},
	radius: {
		button: '0.5rem',
		sm: '0.25rem',
		md: '0.375rem',
		lg: '0.5rem',
		xl: '0.75rem',
		full: '9999px',
	},
	shadows: {
		navbar: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
		buttonHover: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
		sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
		md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
		lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
		xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
		focusRing: '0 0 0 4px rgba(8, 55, 99, 0.2)',
	},
	overlays: {
		backdrop: 'rgba(17, 24, 39, 0.75)',
		light: 'rgba(255, 255, 255, 0.8)',
		primaryRing: 'rgba(8, 55, 99, 0.1)',
		dangerRing: 'rgba(239, 68, 68, 0.1)',
	},
};

/** Deep merges two objects, with override values taking precedence. */
function deepMerge<T extends Record<string, any>>(target: T, override: DeepPartial<T>): T {
	const result = { ...target };

	for (const key in override) {
		const overrideValue = override[key];
		if (overrideValue === undefined) continue;

		if (typeof overrideValue === 'object' && overrideValue !== null && !Array.isArray(overrideValue)) {
			result[key] = deepMerge(result[key] as Record<string, any>, overrideValue as DeepPartial<any>) as T[Extract<
				keyof T,
				string
			>];
		} else {
			result[key] = overrideValue as T[Extract<keyof T, string>];
		}
	}

	return result;
}

/** Gets a value from a nested object using a dot-notation path. */
function getPath(obj: any, path: string): any {
	return path.split('.').reduce((current, key) => current?.[key], obj);
}

/**
 * Creates a complete CSS theme string from partial token overrides.
 * Merges overrides with DEFAULT_TOKENS and outputs a `[data-theme="name"]` CSS block.
 */
export function createTheme(name: string, overrides: DeepPartial<ThemeTokens> = {}): string {
	const tokens = deepMerge(DEFAULT_TOKENS, overrides);

	const cssVariables = Object.entries(TOKEN_TO_CSS_VAR)
		.map(([tokenPath, cssVarName]) => {
			const value = getPath(tokens, tokenPath);
			return value !== undefined ? `  ${cssVarName}: ${value};` : null;
		})
		.filter(Boolean);

	return `[data-theme="${name}"] {\n${cssVariables.join('\n')}\n}`;
}

/** Wraps a generated theme in a `<style>` tag for direct HTML injection. */
export function createThemeStyleTag(name: string, overrides: DeepPartial<ThemeTokens> = {}): string {
	return `<style>\n${createTheme(name, overrides)}\n</style>`;
}
