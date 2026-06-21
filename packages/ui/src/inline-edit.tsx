'use client';

import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import { Check, X } from 'lucide-react';
import { cn } from './lib/utils';

export interface InlineEditProps {
	value: string;
	onSave: (value: string) => void;
	placeholder?: string;
	className?: string;
	inputClassName?: string;
	disabled?: boolean;
	validate?: (value: string) => string | null;
	size?: 'sm' | 'md' | 'lg';
}

export function InlineEdit({
	value,
	onSave,
	placeholder = 'Click to edit...',
	className,
	inputClassName,
	disabled = false,
	validate,
	size = 'md',
}: InlineEditProps) {
	const [isEditing, setIsEditing] = useState(false);
	const [editValue, setEditValue] = useState(value);
	const [error, setError] = useState<string | null>(null);
	const inputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		setEditValue(value);
	}, [value]);

	useEffect(() => {
		if (isEditing && inputRef.current) {
			inputRef.current.focus();
			inputRef.current.select();
		}
	}, [isEditing]);

	const handleStartEdit = () => {
		if (disabled) return;
		setIsEditing(true);
		setEditValue(value);
		setError(null);
	};

	const handleConfirm = () => {
		if (validate) {
			const validationError = validate(editValue);
			if (validationError) {
				setError(validationError);
				return;
			}
		}
		onSave(editValue);
		setIsEditing(false);
		setError(null);
	};

	const handleCancel = () => {
		setEditValue(value);
		setIsEditing(false);
		setError(null);
	};

	const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') {
			handleConfirm();
		} else if (e.key === 'Escape') {
			handleCancel();
		}
	};

	const sizeClass = size !== 'md' ? `inline-edit-${size}` : '';

	if (isEditing) {
		return (
			<div className={cn('inline-edit-container', sizeClass, className)}>
				<div className="inline-edit-edit-container">
					<div className="inline-edit-input-wrapper">
						<input
							ref={inputRef}
							type="text"
							value={editValue}
							onChange={(e) => {
								setEditValue(e.target.value);
								setError(null);
							}}
							onKeyDown={handleKeyDown}
							className={cn('inline-edit-input', error && 'has-error', inputClassName)}
							placeholder={placeholder}
						/>
						<div className="inline-edit-actions">
							<button
								type="button"
								onClick={handleConfirm}
								className="inline-edit-btn inline-edit-btn-confirm"
								aria-label="Confirm"
							>
								<Check />
							</button>
							<button
								type="button"
								onClick={handleCancel}
								className="inline-edit-btn inline-edit-btn-cancel"
								aria-label="Cancel"
							>
								<X />
							</button>
						</div>
					</div>
					{error && <span className="inline-edit-error">{error}</span>}
				</div>
			</div>
		);
	}

	return (
		<div className={cn('inline-edit-container', sizeClass, className)}>
			<div
				onClick={handleStartEdit}
				className={cn('inline-edit-view', disabled && 'disabled')}
				role="button"
				tabIndex={disabled ? -1 : 0}
				onKeyDown={(e) => {
					if (e.key === 'Enter' || e.key === ' ') {
						handleStartEdit();
					}
				}}
			>
				<span className={!value ? 'inline-edit-placeholder' : undefined}>{value || placeholder}</span>
			</div>
		</div>
	);
}
