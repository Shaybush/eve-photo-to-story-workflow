'use client';

import {
	AreaChart as RechartsAreaChart,
	Area,
	XAxis,
	YAxis,
	ResponsiveContainer,
	Tooltip as RechartTooltip,
	Legend,
	CartesianGrid,
} from 'recharts';
import { useState } from 'react';
import { Checkbox } from '../checkbox';
import { LucideFilter } from 'lucide-react';
import dayjs from 'dayjs';
import { FilterMenu } from '../filter-menu';

export interface AreaSeries {
	key: string;
	label: string;
	fill: string;
	stroke: string;
	stackId?: string;
	fillOpacity?: number;
}

interface AreaChartProps<T extends Record<string, any>> {
	data: T[];
	series: AreaSeries[];
	defaultVisible?: string[];
	yAxisDomain?: [number, number];
	withFilters?: boolean;
	dateKey?: string;
}

/**
 * ✅ ReusableAreaChart
 * - Toggle visibility of each area series
 * - Works with any data structure that matches the series keys
 * - Supports stacked areas for composition views
 * - Supports gradient fills with fillOpacity
 */
export function AreaChart<T extends Record<string, any>>({
	data,
	series,
	defaultVisible = [],
	yAxisDomain = [0, 10],
	withFilters = false,
	dateKey = 'date',
}: AreaChartProps<T>) {
	const [visibleSeries, setVisibleSeries] = useState<Record<string, boolean>>(
		series.reduce((acc, s) => ({ ...acc, [s.key]: defaultVisible.includes(s.key) }), {} as Record<string, boolean>)
	);

	const toggleSeries = (key: string) => setVisibleSeries((prev) => ({ ...prev, [key]: !prev[key] }));

	return (
		<>
			{withFilters && (
				<div className="w-full text-right">
					<FilterMenu
						title="Filter Area Series"
						trigger={
							<button className="px-3 py-2 border rounded-md border-primary text-primary hover:bg-primary hover:text-white text-sm">
								<LucideFilter className="w-4 h-4" />
							</button>
						}
					>
						{series.map((area) => {
							const isChecked = !!visibleSeries[area.key];
							return (
								<div
									key={area.key}
									className="flex items-center justify-between gap-1 px-2 py-1 hover:bg-gray-50 rounded cursor-pointer"
								>
									<div className="flex items-center gap-2 flex-1" onClick={() => toggleSeries(area.key)}>
										<div onClick={(e) => e.stopPropagation()}>
											<Checkbox
												checked={isChecked}
												onChange={(checked: boolean) => {
													if (checked !== isChecked) {
														toggleSeries(area.key);
													}
												}}
											/>
										</div>
										<span className="text-sm">{area.label}</span>
									</div>
									<span className="text-xs" style={{ color: area.fill }}>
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
					<RechartsAreaChart data={data} margin={{ top: 20, right: 30, left: 10, bottom: 5 }}>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis
							dataKey={dateKey}
							tickLine={false}
							tickFormatter={(label: string | number) => dayjs(label).format('MMM DD, YYYY')}
						/>

						<YAxis domain={yAxisDomain} tickLine={false} />

						<RechartTooltip
							formatter={(value) => (typeof value === 'number' ? value.toFixed(1) : String(value ?? ''))}
							labelFormatter={(label) => `Date: ${label}`}
						/>

						<Legend formatter={(label: string) => series.find((s) => s.key === label)?.label} />

						{series.map(
							(area) =>
								visibleSeries[area.key] && (
									<Area
										key={area.key}
										type="monotone"
										dataKey={area.key}
										stroke={area.stroke}
										fill={area.fill}
										fillOpacity={area.fillOpacity ?? 0.6}
										strokeWidth={2}
										stackId={area.stackId}
									/>
								)
						)}
					</RechartsAreaChart>
				</ResponsiveContainer>
			</div>
		</>
	);
}
