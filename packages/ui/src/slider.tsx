'use client';

import {
	useEffect,
	useRef,
	useState,
	type MouseEvent as ReactMouseEvent,
	type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { cn } from './lib/utils';

export interface SliderMark {
	value: number;
	label?: string;
}

export interface SliderProps {
	name: 'frequency' | 'intensity' | 'duration' | 'rating';
	min?: number;
	max?: number;
	step?: number;
	marks: SliderMark[];
	ariaLabel: string;
	leftLegend: string;
	rightLegend: string;
	value: number | null;
	onChange: (value: number) => void;
	required?: boolean;
	helpText?: string;
	showValueBubble?: boolean;
	error?: string;
	disabled?: boolean;
}

export function Slider(props: SliderProps) {
	const {
		name,
		min = 0,
		max = 10,
		step = 1,
		marks,
		ariaLabel,
		leftLegend,
		rightLegend,
		value,
		onChange,
		required = true,
		helpText,
		showValueBubble = true,
		error,
		disabled = false,
	} = props;
	const [isDragging, setIsDragging] = useState(false);
	const [isFocused, setIsFocused] = useState(false);
	const trackRef = useRef<HTMLDivElement>(null);
	const thumbRef = useRef<HTMLButtonElement>(null);

	const getValueLabel = (val: number): string => {
		const mark = marks.find((m) => m.value === val);
		return mark?.label || '';
	};

	const getPercentage = (val: number): number => {
		return ((val - min) / (max - min)) * 100;
	};

	const getValueFromPosition = (clientX: number): number => {
		if (!trackRef.current) return min;

		const rect = trackRef.current.getBoundingClientRect();
		const percentage = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
		const rawValue = min + percentage * (max - min);
		const snappedValue = Math.round(rawValue / step) * step;
		return Math.max(min, Math.min(max, snappedValue));
	};

	const handleTrackClick = (e: ReactMouseEvent<HTMLDivElement>) => {
		if (disabled) return;
		const newValue = getValueFromPosition(e.clientX);
		onChange(newValue);
	};

	const handleMouseDown = (e: ReactMouseEvent) => {
		if (disabled) return;
		e.preventDefault();
		setIsDragging(true);
		thumbRef.current?.focus();
	};

	const handleKeyDown = (e: ReactKeyboardEvent) => {
		if (disabled) return;
		let newValue = value ?? min;

		switch (e.key) {
			case 'ArrowLeft':
			case 'ArrowDown':
				e.preventDefault();
				newValue = Math.max(min, newValue - step);
				onChange(newValue);
				break;
			case 'ArrowRight':
			case 'ArrowUp':
				e.preventDefault();
				newValue = Math.min(max, newValue + step);
				onChange(newValue);
				break;
			case 'Home':
				e.preventDefault();
				onChange(min);
				break;
			case 'End':
				e.preventDefault();
				onChange(max);
				break;
			case 'PageDown':
				e.preventDefault();
				newValue = Math.max(min, newValue - step * 2);
				onChange(newValue);
				break;
			case 'PageUp':
				e.preventDefault();
				newValue = Math.min(max, newValue + step * 2);
				onChange(newValue);
				break;
		}
	};

	useEffect(() => {
		if (!isDragging || disabled) return;

		const handleMouseMove = (e: MouseEvent) => {
			if (!trackRef.current) return;
			const rect = trackRef.current.getBoundingClientRect();
			const percentage = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
			const rawValue = min + percentage * (max - min);
			const snappedValue = Math.round(rawValue / step) * step;
			onChange(Math.max(min, Math.min(max, snappedValue)));
		};

		const handleMouseUp = () => {
			setIsDragging(false);
		};

		window.addEventListener('mousemove', handleMouseMove);
		window.addEventListener('mouseup', handleMouseUp);
		return () => {
			window.removeEventListener('mousemove', handleMouseMove);
			window.removeEventListener('mouseup', handleMouseUp);
		};
	}, [isDragging, disabled, min, max, step, onChange]);

	const currentValue = value ?? min;
	const currentPercentage = getPercentage(currentValue);
	const currentLabel = getValueLabel(currentValue);

	return (
		<div className={cn('slider-container', disabled && 'slider-container-disabled')}>
			{/* Value Bubble */}
			{showValueBubble && value !== null && (
				<div className="slider-value-bubble-container" aria-live="polite" aria-atomic="true">
					<div className="slider-value-bubble-wrapper" style={{ left: `${currentPercentage}%` }}>
						<div className="slider-value-bubble">
							<div className="slider-value-display">{currentValue}</div>
							{currentLabel && <div className="slider-value-label">{currentLabel}</div>}
						</div>
					</div>
				</div>
			)}

			{/* Slider Track */}
			<div className={cn('slider-track-container', disabled && 'slider-track-container-disabled')}>
				<div
					ref={trackRef}
					className={cn('slider-track', disabled && 'slider-track-disabled')}
					onClick={handleTrackClick}
				>
					{/* Progress Fill */}
					<div
						className={cn('slider-progress', disabled && 'slider-progress-disabled')}
						style={{ width: `${currentPercentage}%` }}
					/>

					{/* Tick Marks */}
					<div className="slider-marks-container">
						{marks.map((mark) => (
							<div
								key={mark.value}
								className="slider-mark"
								style={{
									left: `${getPercentage(mark.value)}%`,
								}}
							/>
						))}
					</div>

					{/* Thumb */}
					<button
						ref={thumbRef}
						type="button"
						role="slider"
						aria-label={ariaLabel}
						aria-valuemin={min}
						aria-valuemax={max}
						aria-valuenow={currentValue}
						aria-valuetext={currentLabel ? `${currentValue}, ${currentLabel}` : `${currentValue}`}
						aria-required={required}
						aria-disabled={disabled}
						disabled={disabled}
						className={cn(
							'slider-thumb',
							isDragging && 'dragging',
							isFocused && 'focused',
							disabled && 'slider-thumb-disabled'
						)}
						style={{ left: `${currentPercentage}%` }}
						onMouseDown={handleMouseDown}
						onKeyDown={handleKeyDown}
						onFocus={() => setIsFocused(true)}
						onBlur={() => setIsFocused(false)}
						tabIndex={disabled ? -1 : 0}
					/>
				</div>

				{/* Legends */}
				<div className="slider-legends">
					<div className="slider-legend-left">{leftLegend}</div>
					<div className="slider-legend-right">{rightLegend}</div>
				</div>

				{/* Numeric Labels */}
				<div className="slider-numeric-labels-container">
					<div className="slider-numeric-labels">
						{marks.map((mark) => (
							<span key={mark.value} className="slider-numeric-label" style={{ left: `${getPercentage(mark.value)}%` }}>
								{mark.value}
							</span>
						))}
					</div>
				</div>
			</div>

			{/* Help Text */}
			{helpText && <p className="slider-help-text">{helpText}</p>}

			{/* Error Message */}
			{error && (
				<p className="slider-error" role="alert">
					{error}
				</p>
			)}
		</div>
	);
}
