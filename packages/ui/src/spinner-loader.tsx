'use client';

import type { CSSProperties } from 'react';
import { cn, hexToRgba } from './lib/utils';

export type SpinnerLoaderVariant = 'circular' | 'dots' | 'pulse' | 'bars';

export interface SpinnerLoaderProps {
	/**
	 * Whether the spinner is visible
	 * @default true
	 */
	loading?: boolean;
	/**
	 * Size of the spinner in pixels
	 * @default 20
	 */
	size?: number;
	/**
	 * Color of the spinner (CSS color value or CSS variable)
	 * @default 'var(--color-primary)'
	 */
	color?: string;
	/**
	 * Speed multiplier for the animation
	 * @default 1
	 */
	speedMultiplier?: number;
	/**
	 * Type of spinner animation
	 * @default 'circular'
	 */
	variant?: SpinnerLoaderVariant;
	/**
	 * Additional CSS class names
	 */
	className?: string;
	/**
	 * CSS override styles
	 */
	cssOverride?: CSSProperties;
}

export function SpinnerLoader({
	loading = true,
	size = 20,
	color = 'var(--color-primary)',
	speedMultiplier = 1,
	variant = 'circular',
	className,
	cssOverride = {},
}: SpinnerLoaderProps) {
	if (!loading) return null;

	const baseSpeed = 1 / speedMultiplier;

	const style: CSSProperties & Record<string, string | number> = {
		width: size,
		height: size,
		...cssOverride,
		'--spinner-color': color,
		'--spinner-color-light': hexToRgba(color, 0.3),
		'--spinner-size': `${size}px`,
		'--spinner-speed': `${baseSpeed}s`,
	};

	return (
		<div
			className={cn('button-spinner', `button-spinner--${variant}`, className)}
			style={style}
			role="status"
			aria-label="Loading"
		>
			{variant === 'circular' && (
				<div className="button-spinner__circular">
					<div className="button-spinner__circular-ring" />
				</div>
			)}

			{variant === 'dots' && (
				<div className="button-spinner__dots">
					<div className="button-spinner__dot" />
					<div className="button-spinner__dot" />
					<div className="button-spinner__dot" />
				</div>
			)}

			{variant === 'pulse' && (
				<div className="button-spinner__pulse">
					<div className="button-spinner__pulse-ring" />
					<div className="button-spinner__pulse-ring" />
				</div>
			)}

			{variant === 'bars' && (
				<div className="button-spinner__bars">
					<div className="button-spinner__bar" />
					<div className="button-spinner__bar" />
					<div className="button-spinner__bar" />
				</div>
			)}
		</div>
	);
}
