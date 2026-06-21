'use client';

import { type ReactNode } from 'react';
import clsx from 'clsx';
import { X } from 'lucide-react';
import { Button } from './button';

export interface FloatingAction {
	label: string;
	onClick: () => void;
	icon?: ReactNode;
	loading?: boolean;
	disabled?: boolean;
	variant?: 'primary' | 'secondary' | 'outline' | 'destructive';
}

export interface FloatingActionsProps {
	/** Number of currently selected items */
	selectedCount: number;
	/** Total number of selectable items (enables "Select all" button) */
	totalCount?: number;
	/** Called when "Select all" is clicked */
	onSelectAll?: () => void;
	/** Called when clear (X) is clicked */
	onClear: () => void;
	/** Action buttons to display */
	actions: FloatingAction[];
	/** Additional className for the outer wrapper */
	className?: string;
}

export function FloatingActions({
	selectedCount,
	totalCount,
	onSelectAll,
	onClear,
	actions,
	className,
}: FloatingActionsProps) {
	if (selectedCount === 0) return null;

	return (
		<div className={clsx('fixed bottom-6 left-1/2 z-50 -translate-x-1/2', className)}>
			<div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-lg">
				<span className="text-sm font-semibold text-primary tabular-nums">
					{selectedCount} selected
				</span>

				{onSelectAll && totalCount !== undefined && selectedCount < totalCount && (
					<button
						type="button"
						onClick={onSelectAll}
						className="text-sm font-medium text-primary/70 transition-colors hover:text-primary"
					>
						Select all
					</button>
				)}

				{actions.length > 0 && <div className="h-5 w-px bg-slate-200" />}

				{actions.map((action) => (
					<Button
						key={action.label}
						onClick={action.onClick}
						loading={action.loading}
						disabled={action.disabled}
						variant={action.variant ?? 'primary'}
						size="sm"
						startIcon={action.icon}
					>
						{action.label}
					</Button>
				))}

				<div className="h-5 w-px bg-slate-200" />

				<button
					type="button"
					onClick={onClear}
					className="inline-flex size-7 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
					aria-label="Clear selection"
					title="Clear selection"
				>
					<X size={16} />
				</button>
			</div>
		</div>
	);
}
