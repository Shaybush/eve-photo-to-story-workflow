'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './button';
import { cn } from './lib/utils';

export interface PaginationProps {
	currentPage: number;
	totalPages: number;
	totalItems?: number;
	onPageChange: (page: number) => void;
	itemLabel?: string;
	className?: string;
}

/**
 * Shared Pagination component for consistent navigation across tables and lists.
 */
export function Pagination({
	currentPage,
	totalPages,
	totalItems,
	onPageChange,
	itemLabel = 'items',
	className,
}: PaginationProps) {
	if (totalPages <= 1) return null;

	return (
		<nav
			className={cn(
				'px-4 sm:px-6 py-4 border border-gray-200 rounded-lg bg-white flex flex-col sm:flex-row items-center justify-between gap-4 mt-4',
				className
			)}
			aria-label="Pagination navigation"
		>
			<div className="text-xs sm:text-sm text-gray-700 order-2 sm:order-1">
				Page {currentPage} of {totalPages}
				{totalItems !== undefined && ` (${totalItems} total ${itemLabel})`}
			</div>
			<div className="flex gap-2 order-1 sm:order-2 w-full sm:w-auto">
				<Button
					variant="outline"
					size="sm"
					onClick={() => onPageChange(currentPage - 1)}
					disabled={currentPage <= 1}
					startIcon={<ChevronLeft className="w-4 h-4" />}
					className="flex-1 sm:flex-initial min-h-[40px] touch-manipulation"
					aria-label="Go to previous page"
				>
					<span className="hidden sm:inline">Previous</span>
					<span className="sm:hidden">Prev</span>
				</Button>
				<Button
					variant="outline"
					size="sm"
					onClick={() => onPageChange(currentPage + 1)}
					disabled={currentPage >= totalPages}
					endIcon={<ChevronRight className="w-4 h-4" />}
					className="flex-1 sm:flex-initial min-h-[40px] touch-manipulation"
					aria-label="Go to next page"
				>
					Next
				</Button>
			</div>
		</nav>
	);
}
