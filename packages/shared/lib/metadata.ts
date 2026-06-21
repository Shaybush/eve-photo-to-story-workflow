import { Metadata } from 'next';
import { Menus, AuthMenu, SystemPages } from '../configs/menu.config';
import { PageMetadata, MenuSubItem } from '../types/menu.type';

/**
 * Default site-wide metadata
 */
const DEFAULT_SITE_NAME = 'Benchmark';
const DEFAULT_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://benchmark.com';
const DEFAULT_OG_IMAGE = '/images/logo.png';

/**
 * Converts a route pattern with parameters (e.g., /patients/:id/detail)
 * to a regex pattern for matching actual paths
 */
function routePatternToRegex(pattern: string): RegExp {
	const regexPattern = pattern.replace(/\//g, '\\/').replace(/:([^/]+)/g, '([^/]+)');
	return new RegExp(`^${regexPattern}$`);
}

/**
 * Finds metadata configuration by matching the pathname against menu routes
 * Supports both exact matches and dynamic route patterns (e.g., /patients/:id/detail)
 *
 * @param pathname - The current pathname (e.g., '/patients' or '/patients/123/detail')
 * @returns The PageMetadata config or null if not found
 *
 * @example
 * ```ts
 * const metadata = getMetadataByPath('/patients');
 * // Returns metadata config for patients list page
 * ```
 */
export function getMetadataByPath(pathname: string): PageMetadata | null {
	// Normalize pathname (remove trailing slash)
	const normalizedPath = pathname.endsWith('/') && pathname !== '/' ? pathname.slice(0, -1) : pathname;

	// Search through all menus and their sub-items
	for (const menu of Menus) {
		for (const subItem of menu.subs) {
			// Exact match
			if (subItem.to === normalizedPath) {
				return subItem.metadata || null;
			}

			// Dynamic route match (e.g., /patients/:id/detail)
			if (subItem.to.includes(':')) {
				const regex = routePatternToRegex(subItem.to);
				if (regex.test(normalizedPath)) {
					return subItem.metadata || null;
				}
			}
		}
	}

	// Search through AuthMenu
	if (AuthMenu) {
		for (const subItem of AuthMenu) {
			// Exact match
			if (subItem.to === normalizedPath) {
				return subItem.metadata || null;
			}

			// Dynamic route match
			if (subItem.to.includes(':')) {
				const regex = routePatternToRegex(subItem.to);
				if (regex.test(normalizedPath)) {
					return subItem.metadata || null;
				}
			}
		}
	}

	// Search through SystemPages (pages that shouldn't appear in navigation)
	if (SystemPages && SystemPages[normalizedPath]) {
		return SystemPages[normalizedPath];
	}

	return null;
}

/**
 * Extracts parameter values from a pathname based on a route pattern
 *
 * @param pathname - Actual path (e.g., '/patients/123/detail')
 * @param pattern - Route pattern (e.g., '/patients/:id/detail')
 * @returns Object with parameter names and values (e.g., { id: '123' })
 */
function extractParams(pathname: string, pattern: string): Record<string, string> {
	const params: Record<string, string> = {};
	const patternParts = pattern.split('/');
	const pathParts = pathname.split('/');

	patternParts.forEach((part, index) => {
		if (part.startsWith(':')) {
			const paramName = part.slice(1);
			params[paramName] = pathParts[index] || '';
		}
	});

	return params;
}

/**
 * Replaces template placeholders in a string with actual values
 *
 * @param template - String with placeholders (e.g., "{patientName} - Details")
 * @param values - Object with replacement values (e.g., { patientName: 'John Doe' })
 * @returns String with placeholders replaced
 *
 * @example
 * ```ts
 * replacePlaceholders("{patientName} - Patient Details", { patientName: "John Doe" })
 * // Returns: "John Doe - Patient Details"
 * ```
 */
export function replacePlaceholders(template: string | undefined, values: Record<string, string>): string | undefined {
	if (!template) return undefined;

	let result = template;
	Object.entries(values).forEach(([key, value]) => {
		result = result.replace(new RegExp(`\\{${key}\\}`, 'g'), value);
	});

	return result;
}

/**
 * Converts PageMetadata to Next.js Metadata format
 * Handles template placeholder replacement for dynamic routes
 *
 * @param pageMetadata - The PageMetadata config from menu.config.tsx
 * @param dynamicValues - Optional values to replace placeholders (e.g., { patientName: 'John Doe' })
 * @returns Next.js Metadata object
 *
 * @example
 * ```ts
 * const metadata = convertToNextMetadata(config, { patientName: 'John Doe' });
 * // Returns Next.js Metadata with "John Doe" replacing {patientName}
 * ```
 */
export function convertToNextMetadata(pageMetadata: PageMetadata, dynamicValues?: Record<string, string>): Metadata {
	const values = dynamicValues || {};

	const metadata: Metadata = {
		title: replacePlaceholders(pageMetadata.title, values) || DEFAULT_SITE_NAME,
		description: replacePlaceholders(pageMetadata.description, values),
	};

	// Add keywords
	if (pageMetadata.keywords && pageMetadata.keywords.length > 0) {
		metadata.keywords = pageMetadata.keywords;
	}

	// Add robots
	if (pageMetadata.robots) {
		metadata.robots = pageMetadata.robots;
	}

	// Add authors
	if (pageMetadata.authors) {
		metadata.authors = pageMetadata.authors;
	}

	// Add OpenGraph metadata
	if (pageMetadata.openGraph) {
		metadata.openGraph = {
			title:
				replacePlaceholders(pageMetadata.openGraph.title, values) || replacePlaceholders(pageMetadata.title, values),
			description:
				replacePlaceholders(pageMetadata.openGraph.description, values) ||
				replacePlaceholders(pageMetadata.description, values),
			url: pageMetadata.openGraph.url,
			siteName: pageMetadata.openGraph.siteName || DEFAULT_SITE_NAME,
			locale: pageMetadata.openGraph.locale || 'en_US',
			type: pageMetadata.openGraph.type || 'website',
			images: pageMetadata.openGraph.images || [
				{
					url: DEFAULT_OG_IMAGE,
					width: 1200,
					height: 630,
				},
			],
		};
	}

	// Add Twitter metadata
	if (pageMetadata.twitter) {
		metadata.twitter = {
			card: pageMetadata.twitter.card || 'summary_large_image',
			site: pageMetadata.twitter.site,
			creator: pageMetadata.twitter.creator,
			title: replacePlaceholders(pageMetadata.twitter.title, values) || replacePlaceholders(pageMetadata.title, values),
			description:
				replacePlaceholders(pageMetadata.twitter.description, values) ||
				replacePlaceholders(pageMetadata.description, values),
			images: pageMetadata.twitter.images,
		};
	}

	return metadata;
}

/**
 * Generates default metadata when no specific page metadata is found
 *
 * @param pathname - Optional pathname to include in title
 * @returns Next.js Metadata object with defaults
 */
export function generateDefaultMetadata(pathname?: string): Metadata {
	const title = pathname
		? `${pathname
				.split('/')
				.filter(Boolean)
				.map((s) => s.charAt(0).toUpperCase() + s.slice(1))
				.join(' ')} | ${DEFAULT_SITE_NAME}`
		: DEFAULT_SITE_NAME;

	return {
		title,
		description: 'Professional benchmarking and patient management system for healthcare practitioners',
		keywords: ['benchmark', 'healthcare', 'patient management', 'medical software'],
		openGraph: {
			title,
			description: 'Professional benchmarking and patient management system',
			siteName: DEFAULT_SITE_NAME,
			images: [
				{
					url: DEFAULT_OG_IMAGE,
					width: 1200,
					height: 630,
				},
			],
			locale: 'en_US',
			type: 'website',
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description: 'Professional benchmarking and patient management system',
		},
	};
}

/**
 * Main utility to get Next.js Metadata for a given path
 * Automatically handles both static and dynamic routes
 *
 * @param pathname - The current pathname
 * @param dynamicValues - Optional dynamic values for template replacement
 * @returns Next.js Metadata object
 *
 * @example
 * // Static route
 * const metadata = getMetadataForPath('/patients');
 *
 * @example
 * // Dynamic route
 * const metadata = getMetadataForPath(
 *   '/patients/123/detail',
 *   { patientName: 'John Doe' }
 * );
 */
export function getMetadataForPath(pathname: string, dynamicValues?: Record<string, string>): Metadata {
	const pageMetadata = getMetadataByPath(pathname);

	if (!pageMetadata) {
		return generateDefaultMetadata(pathname);
	}

	return convertToNextMetadata(pageMetadata, dynamicValues);
}

/**
 * Helper to find the menu item configuration for a given path
 * Useful for accessing route configuration beyond just metadata
 *
 * @param pathname - The pathname to search for
 * @returns The MenuSubItem or null if not found
 */
export function getMenuItemByPath(pathname: string): MenuSubItem | null {
	const normalizedPath = pathname.endsWith('/') && pathname !== '/' ? pathname.slice(0, -1) : pathname;

	for (const menu of Menus) {
		for (const subItem of menu.subs) {
			if (subItem.to === normalizedPath) {
				return subItem;
			}

			if (subItem.to.includes(':')) {
				const regex = routePatternToRegex(subItem.to);
				if (regex.test(normalizedPath)) {
					return subItem;
				}
			}
		}
	}

	// Search through AuthMenu
	if (AuthMenu) {
		for (const subItem of AuthMenu) {
			if (subItem.to === normalizedPath) {
				return subItem;
			}

			if (subItem.to.includes(':')) {
				const regex = routePatternToRegex(subItem.to);
				if (regex.test(normalizedPath)) {
					return subItem;
				}
			}
		}
	}

	return null;
}
