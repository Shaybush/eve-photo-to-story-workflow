'use client';

import type React from 'react';
import { cn } from './lib/utils';

// Shared color configuration for all switch variants
const SWITCH_COLOR_CLASSES = {
	blue: {
		active: 'bg-blue-600',
		activeHover: 'hover:bg-blue-700',
		thumb: 'bg-white',
		ring: 'ring-blue-600',
	},
	green: {
		active: 'bg-green-600',
		activeHover: 'hover:bg-green-700',
		thumb: 'bg-white',
		ring: 'ring-green-600',
	},
	purple: {
		active: 'bg-purple-600',
		activeHover: 'hover:bg-purple-700',
		thumb: 'bg-white',
		ring: 'ring-purple-600',
	},
	red: {
		active: 'bg-red-600',
		activeHover: 'hover:bg-red-700',
		thumb: 'bg-white',
		ring: 'ring-red-600',
	},
	orange: {
		active: 'bg-orange-600',
		activeHover: 'hover:bg-orange-700',
		thumb: 'bg-white',
		ring: 'ring-orange-600',
	},
	primary: {
		active: 'bg-primary',
		activeHover: 'hover:bg-primary/90',
		thumb: 'bg-white',
		ring: 'ring-primary',
	},
} as const;

export interface SwitchProps {
	checked: boolean;
	onChange: (checked: boolean) => void;
	disabled?: boolean;
	error?: string;
	label?: string;
	helpText?: string;
	ariaLabel?: string;
	required?: boolean;
	color?: 'blue' | 'green' | 'purple' | 'red' | 'orange' | 'primary';
}

export function Switch(props: SwitchProps) {
	const {
		checked,
		onChange,
		disabled = false,
		error,
		helpText,
		ariaLabel,
		required = false,
		label,
		color = 'primary',
	} = props;

	const currentColor = SWITCH_COLOR_CLASSES[color];

	const SwitchToggle = ({
		checked,
		onChange,
		disabled: toggleDisabled,
		ariaLabel,
	}: {
		checked: boolean;
		onChange: () => void;
		disabled?: boolean;
		ariaLabel?: string;
	}) => (
		<button
			type="button"
			role="switch"
			aria-checked={checked}
			aria-label={ariaLabel}
			disabled={toggleDisabled}
			onClick={onChange}
			onKeyDown={(e) => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					onChange();
				}
			}}
			className={cn(
				'relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
				checked ? currentColor.active : 'bg-muted',
				checked && !toggleDisabled && currentColor.activeHover,
				toggleDisabled && 'opacity-50 cursor-not-allowed',
				!toggleDisabled && 'cursor-pointer',
				currentColor.ring
			)}
			tabIndex={toggleDisabled ? -1 : 0}
		>
			<span
				className={cn(
					'inline-block h-4 w-4 transform rounded-full transition-transform',
					currentColor.thumb,
					checked ? 'translate-x-6' : 'translate-x-1'
				)}
			/>
		</button>
	);

	return (
		<div
			className={cn('switch-container', disabled && 'switch-container-disabled')}
			role="group"
			aria-label={ariaLabel || 'Switch'}
		>
			<SwitchToggle checked={checked} onChange={() => onChange(!checked)} disabled={disabled} ariaLabel={ariaLabel || label} />
			<span className="switch-select-all-text text-sm font-medium text-foreground">{label}</span>

			{helpText && <p className="switch-help-text text-xs text-muted-foreground mt-2 px-3">{helpText}</p>}

			{error && (
				<p className="switch-error text-xs text-red-600 mt-2 px-3" role="alert">
					{error}
				</p>
			)}
		</div>
	);
}

export interface SingleSwitchProps {
	checked: boolean;
	onChange: (checked: boolean) => void;
	label?: string;
	description?: string;
	disabled?: boolean;
	ariaLabel?: string;
	color?: 'blue' | 'green' | 'purple' | 'red' | 'orange' | 'primary';
	className?: string;
}

export function SingleSwitch(props: SingleSwitchProps) {
	const { checked, onChange, label, description, disabled = false, ariaLabel, color = 'primary', className } = props;

	const currentColor = SWITCH_COLOR_CLASSES[color];

	return (
		<label
			className={cn(
				'flex items-center gap-3',
				disabled && 'opacity-50 cursor-not-allowed',
				!disabled && 'cursor-pointer',
				className
			)}
		>
			<button
				type="button"
				role="switch"
				aria-checked={checked}
				aria-label={ariaLabel || label}
				disabled={disabled}
				onClick={() => onChange(!checked)}
				onKeyDown={(e) => {
					if (e.key === 'Enter' || e.key === ' ') {
						e.preventDefault();
						onChange(!checked);
					}
				}}
				className={cn(
					'relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 flex-shrink-0',
					checked ? currentColor.active : 'bg-muted',
					checked && !disabled && currentColor.activeHover,
					disabled && 'cursor-not-allowed',
					!disabled && 'cursor-pointer',
					currentColor.ring
				)}
				tabIndex={disabled ? -1 : 0}
			>
				<span
					className={cn(
						'inline-block h-4 w-4 transform rounded-full transition-transform',
						currentColor.thumb,
						checked ? 'translate-x-6' : 'translate-x-1'
					)}
				/>
			</button>
			{(label || description) && (
				<div className="flex-1">
					{label && <span className="text-sm text-foreground font-medium">{label}</span>}
					{description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
				</div>
			)}
		</label>
	);
}
