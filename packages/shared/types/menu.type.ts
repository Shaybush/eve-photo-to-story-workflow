import { ReactNode } from 'react';

/**
 * OpenGraph metadata for social media sharing
 */
export type OpenGraphMetadata = {
	title?: string;
	description?: string;
	url?: string;
	siteName?: string;
	images?: Array<{
		url: string;
		width?: number;
		height?: number;
		alt?: string;
	}>;
	locale?: string;
	type?: 'website' | 'article' | 'profile';
};

/**
 * Twitter card metadata
 */
export type TwitterMetadata = {
	card?: 'summary' | 'summary_large_image' | 'app' | 'player';
	site?: string;
	creator?: string;
	title?: string;
	description?: string;
	images?: string[];
};

/**
 * Comprehensive page metadata for SEO and social sharing
 *
 * @example
 * ```ts
 * const metadata: PageMetadata = {
 *   title: "Dashboard | Benchmark",
 *   description: "View your analytics and insights",
 *   keywords: ["dashboard", "analytics", "benchmark"],
 *   openGraph: {
 *     title: "Dashboard",
 *     description: "View your analytics",
 *     images: [{ url: "/images/og-dashboard.jpg" }]
 *   }
 * }
 * ```
 */
export type PageMetadata = {
	/** Page title - will be used in <title> tag and OpenGraph */
	title: string;
	/** Page description - used for meta description and OpenGraph */
	description: string;
	/** SEO keywords for the page */
	keywords?: string[];
	/** OpenGraph metadata for social media sharing */
	openGraph?: OpenGraphMetadata;
	/** Twitter card metadata */
	twitter?: TwitterMetadata;
	/** Robots meta tag (e.g., "index, follow" or "noindex, nofollow") */
	robots?: string;
	/** Canonical URL for the page */
	canonical?: string;
	/** Additional authors for the page */
	authors?: Array<{ name: string; url?: string }>;
};

export type MenuSubItem = {
	label: string;
	to: string;
	icon: ReactNode;
	tags?: string[];
	/**
	 * Page metadata for SEO and social sharing.
	 * Use template placeholders like {patientName} for dynamic routes.
	 *
	 * @example
	 * ```ts
	 * metadata: {
	 *   title: "{patientName} - Patient Details | Benchmark",
	 *   description: "View detailed information for {patientName}"
	 * }
	 * ```
	 */
	metadata?: PageMetadata;
};

export type Menu = {
	label: string;
	icon?: ReactNode;
	subs: MenuSubItem[];
	tags?: string[];
};
type Video = {
	id: string;
	title: string;
	description: string;
	duration: string;
	url: string;
	thumbnail: string;
};
export type Section = {
	id: string;
	title: string;
	videos: Video[];
};
