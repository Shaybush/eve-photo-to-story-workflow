'use client';

import {
	BarChart as RechartsBarChart,
	Bar,
	XAxis,
	YAxis,
	ResponsiveContainer,
	Tooltip as RechartTooltip,
	Legend,
	CartesianGrid,
	ReferenceLine,
} from 'recharts';
import { useState, useEffect, useMemo } from 'react';
import { Checkbox } from '../checkbox';
import { LucideFilter } from 'lucide-react';
import { FilterMenu } from '../filter-menu';

export interface BarSeries {
	key: string;
	label: string;
	fill: string;
	stackId?: string;
	radius?: number | [number, number, number, number];
}

interface BarChartProps<T extends Record<string, any>> {
	data: T[];
	series: BarSeries[];
	defaultVisible?: string[];
	yAxisDomain?: [number, number];
	withFilters?: boolean;
	filterTitle?: string;
	categoryKey?: string;
	barSize?: number;
	barCategoryGap?: string | number;
	barGap?: number;
	yAxisLabel?: string;
	referenceLine?: number;
}

/**
 * ✅ ReusableBarChart
 * - Toggle visibility of each bar series
 * - Works with any data structure that matches the series keys
 * - Supports grouped bars (side-by-side), separated bars (single series), and stacked bars
 * - Configurable bar styling (size, gaps, radius)
 */
const CustomXAxisTick = ({ x, y, payload }: any) => {
	const maxLength = 20;
	const text = payload.value;
	const truncated = text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;

	return (
		<g transform={`translate(${x},${y})`}>
			<text x={0} y={0} dy={16} textAnchor="middle" fill="var(--text-secondary)" fontSize={12}>
				<title>{text}</title>
				{truncated}
			</text>
		</g>
	);
};

export function BarChart<T extends Record<string, any>>({
	data,
	series,
	defaultVisible = [],
	yAxisDomain = [0, 10],
	withFilters = false,
	filterTitle = 'Filter Bar Series',
	categoryKey,
	barSize,
	barCategoryGap = '20%',
	barGap = 4,
	yAxisLabel,
	referenceLine,
}: BarChartProps<T>) {
	// Create a stable key from series to detect changes
	const seriesKey = useMemo(() => series.map((s) => s.key).join(','), [series]);

	const [visibleSeries, setVisibleSeries] = useState<Record<string, boolean>>(() =>
		series.reduce((acc, s) => ({ ...acc, [s.key]: defaultVisible.includes(s.key) }), {} as Record<string, boolean>)
	);

	// Update visibility when series changes (e.g., when data loads)
	useEffect(() => {
		setVisibleSeries(
			series.reduce(
				(acc, s) => ({
					...acc,
					[s.key]: defaultVisible.length > 0 ? defaultVisible.includes(s.key) : true,
				}),
				{} as Record<string, boolean>
			)
		);
	}, [series, seriesKey, defaultVisible]);

	const toggleSeries = (key: string) => setVisibleSeries((prev) => ({ ...prev, [key]: !prev[key] }));

	// Auto-detect category key if not provided (use first key in data)
	const xAxisKey = categoryKey || (data[0] ? Object.keys(data[0])[0] : '');

	return (
		<>
			{withFilters && (
				<div className="w-full text-right">
					<FilterMenu
						title={filterTitle}
						trigger={
							<button className="px-3 py-2 border rounded-md border-primary text-primary hover:bg-primary hover:text-white text-sm">
								<LucideFilter className="w-4 h-4" />
							</button>
						}
					>
						{series.map((bar) => {
							const isChecked = !!visibleSeries[bar.key];
							return (
								<div
									key={bar.key}
									className="flex items-center justify-between gap-1 px-2 py-1 hover:bg-gray-50 rounded cursor-pointer"
								>
									<div className="flex items-center gap-2 flex-1" onClick={() => toggleSeries(bar.key)}>
										<div onClick={(e) => e.stopPropagation()}>
											<Checkbox
												checked={isChecked}
												onChange={(checked: boolean) => {
													if (checked !== isChecked) {
														toggleSeries(bar.key);
													}
												}}
											/>
										</div>
										<span className="text-sm">{bar.label}</span>
									</div>
									<span className="text-xs" style={{ color: bar.fill }}>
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
					<RechartsBarChart
						data={data}
						margin={{ top: 20, right: 30, left: yAxisLabel ? 20 : 10, bottom: 5 }}
						barCategoryGap={barCategoryGap}
						barGap={barGap}
					>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis dataKey={xAxisKey} tickLine={false} tick={<CustomXAxisTick />} interval={0} />
						<YAxis
							domain={yAxisDomain}
							tickLine={false}
							label={yAxisLabel ? { value: yAxisLabel, angle: -90, position: 'insideLeft' } : undefined}
						/>

						<RechartTooltip
							formatter={(value, name) => [
								typeof value === 'number' ? value.toFixed(1) : String(value ?? ''),
								series.find((s) => s.key === name)?.label || String(name ?? ''),
							]}
							labelFormatter={(label) => label}
						/>

						<Legend formatter={(label: string) => series.find((s) => s.key === label)?.label} />
						{referenceLine !== undefined && (
							<ReferenceLine
								y={referenceLine}
								stroke="var(--text-secondary)"
								strokeDasharray="3 3"
								label={{ value: `${referenceLine}%`, position: 'top' }}
							/>
						)}

						{series.map(
							(bar) =>
								visibleSeries[bar.key] && (
									<Bar
										key={bar.key}
										dataKey={bar.key}
										fill={bar.fill}
										stackId={bar.stackId}
										radius={bar.radius}
										barSize={barSize}
									/>
								)
						)}
					</RechartsBarChart>
				</ResponsiveContainer>
			</div>
		</>
	);
}
