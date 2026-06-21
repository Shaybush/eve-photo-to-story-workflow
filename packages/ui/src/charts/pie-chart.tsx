'use client';

import {
	PieChart as RechartsPieChart,
	Pie,
	Cell,
	ResponsiveContainer,
	Tooltip as RechartTooltip,
	Legend,
} from 'recharts';
import { useState } from 'react';
import { Checkbox } from '../checkbox';
import { LucideFilter } from 'lucide-react';
import { FilterMenu } from '../filter-menu';

export interface PieSeries {
	key: string;
	label: string;
	fill: string;
}

interface PieChartProps<T extends Record<string, any>> {
	data: T[];
	series: PieSeries[];
	defaultVisible?: number[];
	withFilters?: boolean;
	innerRadius?: number;
	outerRadius?: number;
	showLabels?: boolean;
	labelKey?: string;
}

/**
 * ✅ ReusablePieChart
 * - Toggle visibility of each pie slice
 * - Works with any data structure that matches the series keys
 * - Supports donut chart variant (innerRadius)
 * - Interactive labels and tooltips
 */
export function PieChart<T extends Record<string, any>>({
	data,
	series,
	defaultVisible,
	withFilters = false,
	innerRadius = 0,
	outerRadius = 120,
	showLabels = true,
	labelKey,
}: PieChartProps<T>) {
	// Use index-based visibility state since pie slices are identified by position, not by key
	const [visibleSeries, setVisibleSeries] = useState<Record<number, boolean>>(
		series.reduce(
			(acc, _, index) => {
				// If defaultVisible is not provided, show all slices by default
				const isVisible = defaultVisible ? defaultVisible.includes(index) : true;
				return { ...acc, [index]: isVisible };
			},
			{} as Record<number, boolean>
		)
	);

	const toggleSeries = (index: number) => setVisibleSeries((prev) => ({ ...prev, [index]: !prev[index] }));

	// Transform data for Recharts Pie component
	// Filter data to only include visible series
	const chartData = data
		.map((item, index) => {
			const seriesItem = series[index];
			if (!seriesItem || !visibleSeries[index]) {
				return null;
			}
			return {
				name: seriesItem.label,
				value: item[seriesItem.key],
				fill: seriesItem.fill,
				key: seriesItem.key,
			};
		})
		.filter((item) => item !== null);

	// Custom label renderer for percentage display
	const renderCustomLabel = (entry: any) => {
		const total = chartData.reduce((sum, item) => sum + (item?.value || 0), 0);
		const percent = ((entry.value / total) * 100).toFixed(1);
		return showLabels ? `${percent}%` : '';
	};

	return (
		<>
			{withFilters && (
				<div className="w-full text-right">
					<FilterMenu
						title="Filter Pie Slices"
						trigger={
							<button className="px-3 py-2 border rounded-md border-primary text-primary hover:bg-primary hover:text-white text-sm">
								<LucideFilter className="w-4 h-4" />
							</button>
						}
					>
						{series.map((slice, index) => {
							const isChecked = !!visibleSeries[index];
							return (
								<div
									key={index}
									className="flex items-center justify-between gap-1 px-2 py-1 hover:bg-gray-50 rounded cursor-pointer"
								>
									<div className="flex items-center gap-2 flex-1" onClick={() => toggleSeries(index)}>
										<div onClick={(e) => e.stopPropagation()}>
											<Checkbox
												checked={isChecked}
												onChange={(checked: boolean) => {
													if (checked !== isChecked) {
														toggleSeries(index);
													}
												}}
											/>
										</div>
										<span className="text-sm">{slice.label}</span>
									</div>
									<span className="text-xs" style={{ color: slice.fill }}>
										■
									</span>
								</div>
							);
						})}
					</FilterMenu>
				</div>
			)}

			{/* Chart */}
			<div className="h-[350px] w-full mt-4">
				<ResponsiveContainer>
					<RechartsPieChart>
						<Pie
							data={chartData}
							cx="50%"
							cy="50%"
							labelLine={false}
							label={renderCustomLabel}
							outerRadius={outerRadius}
							innerRadius={innerRadius}
							fill="var(--color-primary)"
							dataKey="value"
						>
							{chartData.map((entry, index) => (
								<Cell key={`cell-${index}`} fill={entry?.fill || 'var(--color-primary)'} />
							))}
						</Pie>
						<RechartTooltip formatter={(value) => (typeof value === 'number' ? value.toFixed(1) : String(value ?? ''))} />
						<Legend />
					</RechartsPieChart>
				</ResponsiveContainer>
			</div>
		</>
	);
}
