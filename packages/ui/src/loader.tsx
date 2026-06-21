'use client';

import type { CSSProperties } from 'react';
import { cn, hexToRgba } from './lib/utils';

interface LoaderProps {
	/**
	 * Whether the loader is visible
	 * @default true
	 */
	loading?: boolean;
	/**
	 * Size of the loader in pixels
	 * @default 60
	 */
	size?: number;
	/**
	 * Color of the loader (CSS color value or CSS variable)
	 * @default 'var(--color-primary)'
	 */
	color?: string;
	/**
	 * Speed multiplier for the animation
	 * @default 1
	 */
	speedMultiplier?: number;
	/**
	 * Additional CSS class names
	 */
	className?: string;
	/**
	 * CSS override styles
	 */
	cssOverride?: CSSProperties;
}

export function Loader({
	loading = true,
	size = 60,
	color = 'var(--color-primary)',
	speedMultiplier = 1,
	className,
	cssOverride = {},
}: LoaderProps) {
	if (!loading) return null;

	const baseSpeed = 2 / speedMultiplier;

	const style: CSSProperties & Record<string, string | number> = {
		width: size,
		height: size,
		...cssOverride,
		'--loader-color': color,
		'--loader-color-light': hexToRgba(color, 0.3),
		'--loader-color-medium': hexToRgba(color, 0.5),
		'--loader-color-glow': hexToRgba(color, 0.6),
		'--loader-size': `${size}px`,
		'--loader-speed': `${baseSpeed}s`,
	};

	return (
		<div
			className={cn('medical-loader', className)}
			style={style}
			role="status"
			aria-label="Loading"
		>
			<div className="medical-loader__container">
				{/* DNA Helix Rings */}
				<div className="medical-loader__ring medical-loader__ring--outer" />
				<div className="medical-loader__ring medical-loader__ring--middle" />
				<div className="medical-loader__ring medical-loader__ring--inner" />

				{/* Orbiting Particles */}
				{[0, 1, 2, 3].map((i) => (
					<div
						key={`particle-${i}`}
						className="medical-loader__particle"
						style={{
							animationDelay: `${(i * baseSpeed) / 4}s`,
						}}
					/>
				))}

				{/* Scanning Arc */}
				<div className="medical-loader__scanner" />

				{/* Center Pulse */}
				<div className="medical-loader__center" />
			</div>
		</div>
	);
}
