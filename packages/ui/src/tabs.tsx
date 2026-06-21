'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import clsx from 'clsx';
import type { ReactNode } from 'react';

/**
 * Represents a single tab item
 */
export type TabItem = {
	/** Unique identifier for the tab */
	id: string;
	/** Display label for the tab */
	label: ReactNode;
	/** Optional icon to display alongside the label */
	icon?: ReactNode;
	/** Content to display when tab is active */
	content: ReactNode;
};

/**
 * Props for the Tabs component
 */
export type TabsProps = {
	/** Array of tab items to display */
	tabs: TabItem[];
	/** ID of the initially active tab (defaults to first tab) */
	defaultTab?: string;
	/** Enable URL query parameter synchronization */
	urlSync?: boolean;
	/** Custom name for the URL query parameter (default: "tab") */
	urlParamName?: string;
	/** Visual style variant for the tabs */
	variant?: 'underline' | 'pills' | 'enclosed';
	/** Custom className for the container */
	className?: string;
	/** Custom className for the tabs header */
	tabsClassName?: string;
	/** Custom className for the content area */
	contentClassName?: string;
	/** Callback fired when the active tab changes */
	onChange?: (tabId: string) => void;
};

/**
 * A flexible tabs component with multiple style variants,
 * optional URL synchronization, and icon support.
 *
 * @example
 * ```tsx
 * <Tabs
 *   variant="underline"
 *   urlSync
 *   tabs={[
 *     { id: 'overview', label: 'Overview', content: <div>Overview</div> },
 *     { id: 'details', label: 'Details', content: <div>Details</div> }
 *   ]}
 * />
 * ```
 */
export const Tabs = ({
	tabs,
	defaultTab,
	urlSync = false,
	urlParamName = 'tab',
	variant = 'underline',
	className,
	tabsClassName,
	contentClassName,
	onChange,
}: TabsProps) => {
	const router = useRouter();
	const searchParams = useSearchParams();

	// Initialize active tab from URL or default
	const getInitialTab = useCallback((): string => {
		if (urlSync) {
			const urlTab = searchParams.get(urlParamName);
			if (urlTab && tabs.some((tab) => tab.id === urlTab)) {
				return urlTab;
			}
		}
		return defaultTab ?? tabs[0]?.id ?? '';
	}, [urlSync, searchParams, urlParamName, defaultTab, tabs]);

	const [activeTab, setActiveTab] = useState<string>(getInitialTab);

	// Sync with URL changes
	useEffect(() => {
		if (urlSync) {
			const urlTab = searchParams.get(urlParamName);
			if (urlTab && tabs.some((tab) => tab.id === urlTab)) {
				setActiveTab(urlTab);
			}
		}
	}, [searchParams, urlParamName, urlSync, tabs]);

	const handleTabChange = useCallback(
		(tabId: string) => {
			setActiveTab(tabId);

			// Update URL if urlSync is enabled
			if (urlSync) {
				const params = new URLSearchParams(searchParams.toString());
				params.set(urlParamName, tabId);
				router.push(`?${params.toString()}`, { scroll: false });
			}

			// Call onChange callback if provided
			onChange?.(tabId);
		},
		[urlSync, urlParamName, searchParams, router, onChange]
	);

	// Variant-specific class mappings
	const variantClasses = {
		header: {
			underline: 'tabs-header-underline',
			pills: 'tabs-header-pills',
			enclosed: 'tabs-header-enclosed',
		},
		button: {
			underline: 'tab-button-underline',
			pills: 'tab-button-pills',
			enclosed: 'tab-button-enclosed',
		},
	};

	return (
		<div className={clsx('tabs-container', className)}>
			{/* Tabs Header */}
			<div
				className={clsx('tabs-header', variantClasses.header[variant], tabsClassName)}
				role="tablist"
				aria-label="Tabs"
			>
				{tabs.map((tab) => {
					const isActive = activeTab === tab.id;

					return (
						<button
							key={tab.id}
							onClick={() => handleTabChange(tab.id)}
							className={clsx('tab-button', variantClasses.button[variant], isActive && 'active')}
							role="tab"
							aria-selected={isActive}
							aria-controls={`tab-panel-${tab.id}`}
							id={`tab-${tab.id}`}
							type="button"
						>
							{tab.icon && (
								<span className="tab-button-icon" aria-hidden="true">
									{tab.icon}
								</span>
							)}
							{tab.label}
						</button>
					);
				})}
			</div>

			{/* Tab Content */}
			<div className={clsx('tabs-content', contentClassName)}>
				{tabs.map((tab) => {
					const isActive = activeTab === tab.id;

					return isActive ? (
						<div
							key={tab.id}
							role="tabpanel"
							id={`tab-panel-${tab.id}`}
							aria-labelledby={`tab-${tab.id}`}
							className="animate-fadeIn"
						>
							{tab.content}
						</div>
					) : null;
				})}
			</div>
		</div>
	);
};
