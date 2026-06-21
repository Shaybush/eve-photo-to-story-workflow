'use client';

import { Checkbox } from '../checkbox';
import type { LineSeries } from './line-chart';

interface FilterItemProps {
	line: LineSeries;
	isChecked: boolean;
	onToggle: () => void;
}

export function FilterItem({ line, isChecked, onToggle }: FilterItemProps) {
	return (
		<div className="flex items-center justify-between gap-1 px-2 py-1 hover:bg-gray-50 rounded cursor-pointer">
			<div className="flex items-center gap-2 flex-1" onClick={onToggle}>
				<div onClick={(e) => e.stopPropagation()}>
					<Checkbox checked={isChecked} onChange={onToggle} />
				</div>
				<span className="text-sm">{line.label}</span>
			</div>
			<span className="text-xs" style={{ color: line.stroke }}>
				▉
			</span>
		</div>
	);
}
