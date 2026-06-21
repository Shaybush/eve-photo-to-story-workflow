import clsx from 'clsx';
import {
	forwardRef,
	useState,
	useCallback,
	type ReactNode,
	type MouseEvent,
	type ForwardedRef,
	type ButtonHTMLAttributes,
	type AnchorHTMLAttributes,
} from 'react';
import { SpinnerLoader } from './spinner-loader';

type ButtonVariant = 'primary' | 'secondary' | 'dark' | 'white' | 'outline' | 'destructive';
type ButtonSize = 'sm' | 'md' | 'lg';
type ButtonSpinnerVariant = 'circular' | 'dots' | 'pulse' | 'bars';

interface BaseButtonProps {
	variant?: ButtonVariant;
	size?: ButtonSize;
	disabled?: boolean;
	loading?: boolean;
	children: ReactNode;
	className?: string;
	startIcon?: ReactNode;
	endIcon?: ReactNode;
	type?: 'button' | 'submit' | 'reset';
	spinnerVariant?: ButtonSpinnerVariant;
}

type ButtonAsButton = BaseButtonProps &
	Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
		href?: never;
	};

type ButtonAsLink = BaseButtonProps &
	Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
		href: string;
	};

type ButtonProps = ButtonAsButton | ButtonAsLink;

const buttonVariants = {
	primary: [
		'bg-primary text-primary-foreground border-primary',
		'hover:bg-primary-hover hover:border-primary-hover',
		'active:bg-primary-dark active:border-primary-dark',
		'focus:ring-2 focus:ring-primary/20 focus:ring-offset-2',
		'disabled:bg-primary/50 disabled:border-primary/50',
	],
	secondary: [
		'bg-secondary text-primary border-secondary',
		'hover:bg-secondary-hover hover:border-secondary-hover',
		'active:bg-secondary-dark active:border-secondary-dark',
		'focus:ring-2 focus:ring-secondary/20 focus:ring-offset-2',
		'disabled:bg-secondary/50 disabled:border-secondary/50',
	],
	dark: [
		'bg-gray-900 text-white border-gray-900',
		'hover:bg-gray-800 hover:border-gray-800',
		'active:bg-gray-950 active:border-gray-950',
		'focus:ring-2 focus:ring-gray-900/20 focus:ring-offset-2',
		'disabled:bg-gray-900/50 disabled:border-gray-900/50',
	],
	white: [
		'bg-white text-gray-900 border-gray-200',
		'hover:bg-gray-50 hover:border-gray-300',
		'active:bg-gray-100 active:border-gray-400',
		'focus:ring-2 focus:ring-gray-200/50 focus:ring-offset-2',
		'disabled:bg-gray-50 disabled:border-gray-200 disabled:text-gray-400',
	],
	outline: [
		'bg-transparent text-primary border-primary',
		'hover:bg-primary hover:text-primary-foreground',
		'active:bg-primary-dark active:text-primary-foreground active:border-primary-dark',
		'focus:ring-2 focus:ring-primary/20 focus:ring-offset-2',
		'disabled:bg-transparent disabled:text-primary/50 disabled:border-primary/50',
	],
	destructive: [
		'bg-red-600 text-white border-red-600',
		'hover:bg-red-700 hover:border-red-700',
		'active:bg-red-800 active:border-red-800',
		'focus:ring-2 focus:ring-red-600/20 focus:ring-offset-2',
		'disabled:bg-red-600/50 disabled:border-red-600/50',
	],
};

const buttonSizes = {
	sm: ['h-8 px-3 text-sm', '[&_svg]:h-3 [&_svg]:w-3'],
	md: ['h-10 px-4 text-sm', '[&_svg]:h-4 [&_svg]:w-4'],
	lg: ['h-12 px-6 text-base', '[&_svg]:h-5 [&_svg]:w-5'],
};

const baseStyles = [
	// Layout & Structure
	'inline-flex items-center justify-center',
	'font-medium transition-all duration-200',
	'border rounded-lg',
	'select-none touch-manipulation',

	// Focus & Accessibility
	'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',

	// Disabled state
	'disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-50',

	// Loading state
	'data-[loading=true]:cursor-wait',

	// Touch target (minimum 44x44px)
	'min-h-[44px] min-w-[44px]',

	// Smooth transforms
	'transform-gpu will-change-transform',

	// Active state animation
	'active:scale-[0.98] active:transition-transform active:duration-75',
];

/**
 * Ripple effect hook for buttons
 */
function useRipple(disabled?: boolean) {
	const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number; size: number }>>([]);

	const addRipple = useCallback(
		(event: MouseEvent<HTMLElement>) => {
			if (disabled) return;

			const button = event.currentTarget;
			const rect = button.getBoundingClientRect();

			// Calculate ripple size (should be large enough to cover the button)
			const size = Math.max(rect.width, rect.height) * 2;

			// Calculate ripple position relative to button
			const x = event.clientX - rect.left - size / 2;
			const y = event.clientY - rect.top - size / 2;

			const newRipple = {
				id: Date.now() + Math.random(), // More unique ID
				x,
				y,
				size,
			};

			setRipples((prev) => [...prev, newRipple]);

			// Remove ripple after animation completes
			setTimeout(() => {
				setRipples((prev) => prev.filter((ripple) => ripple.id !== newRipple.id));
			}, 700);
		},
		[disabled]
	);

	const rippleElements = ripples.map((ripple) => (
		<span
			key={ripple.id}
			className="absolute pointer-events-none"
			style={{
				left: ripple.x,
				top: ripple.y,
				width: ripple.size,
				height: ripple.size,
			}}
		>
			<span
				className="absolute inset-0 rounded-full bg-white/20 animate-[ripple_0.7s_ease-out_forwards] scale-0"
				style={{
					animation: 'ripple 0.7s ease-out forwards',
				}}
			/>
		</span>
	));

	return { addRipple, rippleElements };
}

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(function Button(
	{
		variant = 'primary',
		size = 'md',
		disabled = false,
		loading = false,
		children,
		className,
		startIcon,
		endIcon,
		type = 'button',
		spinnerVariant = 'bars',
		...props
	},
	ref
) {
	const isDisabled = disabled || loading;
	const { addRipple, rippleElements } = useRipple(isDisabled);

	const classes = clsx(
		baseStyles,
		buttonVariants[variant],
		buttonSizes[size],
		'relative overflow-hidden', // Essential for ripple effect
		className
	);

	const content = (
		<>
			{/* Ripple container */}
			<span className="absolute inset-0 pointer-events-none">{rippleElements}</span>

			{/* Button content */}
			<span
				className={clsx(
					'relative z-10 flex items-center justify-center',
					size === 'sm' ? 'gap-1.5' : size === 'lg' ? 'gap-2.5' : 'gap-2'
				)}
			>
				{loading && (
					<SpinnerLoader variant={spinnerVariant} size={20} color={variant === 'primary' ? 'var(--color-primary-foreground)' : 'var(--color-primary)'} />
				)}
				{!loading && startIcon && (
					<span className="flex-shrink-0" aria-hidden="true">
						{startIcon}
					</span>
				)}
				<span className={clsx(loading && 'opacity-70')}>{children}</span>
				{!loading && endIcon && (
					<span className="flex-shrink-0" aria-hidden="true">
						{endIcon}
					</span>
				)}
			</span>

			{/* Touch target enhancement for mobile */}
			<span
				className="absolute inset-0 [@media(pointer:coarse)]:-inset-2 [@media(pointer:fine)]:hidden"
				aria-hidden="true"
			/>
		</>
	);

	if ('href' in props && props.href) {
		return (
			<a
				ref={ref as ForwardedRef<HTMLAnchorElement>}
				className={classes}
				data-loading={loading}
				aria-disabled={isDisabled}
				onMouseDown={addRipple}
				{...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
			>
				{content}
			</a>
		);
	}

	return (
		<button
			ref={ref as ForwardedRef<HTMLButtonElement>}
			type={type}
			disabled={isDisabled}
			className={classes}
			data-loading={loading}
			onMouseDown={addRipple}
			{...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
		>
			{content}
		</button>
	);
});

Button.displayName = 'Button';

/**
 * TouchTarget component for improving mobile touch targets
 */
export function TouchTarget({ children }: { children: ReactNode }) {
	return (
		<>
			{children}
			<span
				className="absolute inset-0 [@media(pointer:coarse)]:-inset-2 [@media(pointer:fine)]:hidden"
				aria-hidden="true"
			/>
		</>
	);
}
