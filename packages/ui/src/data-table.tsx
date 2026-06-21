'use client';

import { ReactNode, useMemo } from 'react';
import { cn } from './lib/utils';
import { Button } from './button';
import { Edit2, Trash2 } from 'lucide-react';
import { Loader } from './loader';

export interface DataTableColumn<T = any> {
	key: string;
	label: ReactNode;
	width?: string;
	align?: 'left' | 'center' | 'right';
	className?: string;
	render?: (value: any, row: T, index: number) => ReactNode;
	sortable?: boolean;
}

export interface ActionButton<T = any> {
	icon: ReactNode;
	label: string;
	onClick: (row: T) => void;
	variant?: 'primary' | 'outline' | 'destructive';
	className?: string;
	disabled?: (row: T) => boolean;
}

export interface DataTableProps<T = any> {
	data: T[];
	columns: DataTableColumn<T>[];
	keyExtractor: (row: T) => string | number;
	actions?: ActionButton<T>[];
	emptyState?: {
		title: string;
		description: string;
	};
	className?: string;
	headerClassName?: string;
	rowClassName?: string | ((row: T, index: number) => string);
	disabled?: boolean;
	loading?: boolean;
	onRowClick?: (row: T) => void;
}

/**
 * Reusable DataTable component with flexible column definitions and actions
 *
 * Features:
 * - Generic type support for type safety
 * - Flexible column rendering with custom render functions
 * - Built-in action buttons (edit, delete, etc.)
 * - Empty state handling
 * - Loading state
 * - Row click handlers
 * - Customizable styling
 */
export function DataTable<T = any>({
	data,
	columns,
	keyExtractor,
	actions = [],
	emptyState,
	className,
	headerClassName,
	rowClassName,
	disabled = false,
	loading = false,
	onRowClick,
}: DataTableProps<T>) {
	const allColumns = useMemo(() => {
		if (!actions.length) return columns;

		const actionsColumn: DataTableColumn<T> = {
			key: 'actions',
			label: 'Actions',
			width: 'w-32',
			align: 'center',
			render: (_, row) => (
				<div className="flex justify-center gap-1">
					{actions.map((action, index) => {
						const isDisabled = disabled || (action.disabled && action.disabled(row));

						return (
							<Button
								key={index}
								variant={action.variant || 'outline'}
								size="sm"
								onClick={() => action.onClick(row)}
								disabled={isDisabled}
								className={cn('w-8 h-8 p-0', action.className)}
								title={action.label}
							>
								{action.icon}
							</Button>
						);
					})}
				</div>
			),
		};

		return [...columns, actionsColumn];
	}, [columns, actions, disabled]);

	const defaultEmptyState = {
		title: 'No data available',
		description: 'There are no records to display.',
	};

	const finalEmptyState = emptyState || defaultEmptyState;

	if (loading) {
		return (
			<div className="flex items-center justify-center py-12">
				<Loader size={32} />
			</div>
		);
	}

	if (!data?.length) {
		return (
			<div className="text-center py-12 text-gray-500 border rounded-xl bg-white">
				<p className="text-lg font-medium mb-2">{finalEmptyState.title}</p>
				<p className="text-sm">{finalEmptyState.description}</p>
			</div>
		);
	}

	return (
		<div className={cn('overflow-x-auto border rounded-xl shadow-sm bg-white', className)}>
			<table className="min-w-full border-collapse table-fixed text-sm">
				<thead>
					<tr className={cn('bg-primary/5 text-gray-700 font-semibold border-b', headerClassName)}>
						{allColumns.map((column) => (
							<th
								key={column.key}
								className={cn(
									'px-4 py-3',
									column.width,
									{
										'text-left': column.align === 'left' || !column.align,
										'text-center': column.align === 'center',
										'text-right': column.align === 'right',
									},
									column.className
								)}
							>
								{column.label}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{data.map((row, index) => {
						const rowKey = keyExtractor(row);
						const computedRowClassName = typeof rowClassName === 'function' ? rowClassName(row, index) : rowClassName;

						return (
							<tr
								key={rowKey}
								className={cn(
									'border-b hover:bg-gray-50 transition-colors',
									disabled && 'opacity-50',
									onRowClick && 'cursor-pointer',
									computedRowClassName
								)}
								onClick={() => onRowClick?.(row)}
							>
								{allColumns.map((column) => {
									const value = column.key === 'actions' ? null : (row as any)[column.key];

									return (
										<td
											key={column.key}
											className={cn(
												'px-4 py-3',
												column.width,
												{
													'text-left': column.align === 'left' || !column.align,
													'text-center': column.align === 'center',
													'text-right': column.align === 'right',
												},
												column.className
											)}
										>
											{column.render ? column.render(value, row, index) : value}
										</td>
									);
								})}
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}

export const createActionButtons = {
	edit: <T,>(onClick: (row: T) => void, disabled?: (row: T) => boolean): ActionButton<T> => ({
		icon: <Edit2 size={14} />,
		label: 'Edit',
		onClick,
		variant: 'outline',
		disabled,
	}),

	delete: <T,>(onClick: (row: T) => void, disabled?: (row: T) => boolean): ActionButton<T> => ({
		icon: <Trash2 size={14} />,
		label: 'Delete',
		onClick,
		variant: 'outline',
		className: 'text-red-500 border-red-500 hover:bg-red-500 hover:text-white',
		disabled,
	}),
};
