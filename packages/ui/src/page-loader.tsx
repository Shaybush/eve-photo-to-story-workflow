'use client';

import Image from 'next/image';
import { cn } from './lib/utils';

interface PageLoaderProps {
	/**
	 * Size variant for the loader
	 * @default 'md'
	 */
	size?: 'sm' | 'md' | 'lg';
	/**
	 * Optional loading message to display below the logo
	 */
	message?: string;
	/**
	 * Additional CSS class names
	 */
	className?: string;
}

const SIZE_MAP = {
	sm: 40,
	md: 80,
	lg: 120,
} as const;

export function PageLoader(props: PageLoaderProps) {
	const { size = 'md', message, className } = props;

	const logoSize = SIZE_MAP[size];

	return (
		<div className={cn('page-loader', className)} role="status" aria-label="Loading page">
			<div className="page-loader__content">
				<Image
					src="/images/logo.png"
					alt="Benchmark logo"
					width={logoSize}
					height={logoSize}
					className="page-loader__logo"
					priority
				/>
				{message && <p className="page-loader__text">{message}</p>}
			</div>
		</div>
	);
}
