'use client';

import { useMemo, useState, useEffect, useCallback } from 'react';
import {
	CartesianGrid,
	Legend,
	Line,
	LineChart as RechartsLineChart,
	Tooltip as RechartTooltip,
	ResponsiveContainer,
	XAxis,
	YAxis,
} from 'recharts';

import dayjs from 'dayjs';
import { LucideFilter } from 'lucide-react';
import { FilterMenu } from '../filter-menu';
import { FilterItem } from './line-chart-filter-item';
import { Checkbox } from '../checkbox';

// Constants
const CHART_CONFIG = {
	MIN_HEIGHT: 350,
	PIXELS_PER_TICK: 22,
	DEFAULT_DOMAIN: [0, 10] as [number, number],
	STROKE_WIDTH: 2,
	DOT_RADIUS: 3,
	ACTIVE_DOT_RADIUS: 6,
	MARGINS: { top: 20, right: 30, left: 20, bottom: 5 },
	MIN_TICKS_FOR_USER_CHOICE: 10,
	MAX_TICKS_FOR_ALL_INTERVALS: 50,
	TARGET_TICK_COUNT: 10,
	MIN_TICK_SPACING: 1, // Minimum space between ticks to avoid overlap
};

export interface LineSeries {
	key: string;
	label: string;
	stroke: string;
	strokeDasharray?: string;
}

interface LineChartProps<T extends Record<string, any>> {
	data: T[];
	series: LineSeries[];
	defaultVisible?: string[];
	yAxisDomain?: [number, number];
	withFilters?: boolean;
}

// Helper Functions
function calculateDomain(
	data: Record<string, any>[],
	visibleSeriesKeys: string[],
	providedDomain?: [number, number]
): [number, number] {
	if (providedDomain) return providedDomain;

	const allValues = data.flatMap((item) =>
		visibleSeriesKeys.map((key) => item[key]).filter((v) => typeof v === 'number' && !isNaN(v))
	);

	if (allValues.length === 0) return CHART_CONFIG.DEFAULT_DOMAIN;

	const min = 0; // Always start from 0
	const max = Math.max(...allValues);
	return [min, Math.ceil(max)];
}

function generateYAxisTicks(domain: [number, number], showAllIntervals: boolean): number[] {
	const totalIntervals = domain[1] - domain[0] + 1;

	// If showing all intervals, show all
	if (showAllIntervals) {
		return Array.from({ length: totalIntervals }, (_, i) => domain[0] + i);
	}

	// Otherwise, show ranges with approximately TARGET_TICK_COUNT ticks
	const step = Math.ceil(totalIntervals / CHART_CONFIG.TARGET_TICK_COUNT);
	const ticks: number[] = [];

	for (let i = domain[0]; i <= domain[1]; i += step) {
		ticks.push(i);
	}

	// Only add the max value if it's not already included and not too close to the last tick
	if (ticks.length > 0) {
		const lastTick = ticks[ticks.length - 1]!;
		if (lastTick !== domain[1] && domain[1] - lastTick > CHART_CONFIG.MIN_TICK_SPACING) {
			ticks.push(domain[1]);
		} else if (lastTick !== domain[1]) {
			// If too close, replace the last tick with the domain max
			ticks[ticks.length - 1] = domain[1];
		}
	}

	return ticks;
}

function calculateDynamicHeight(tickCount: number): number {
	return Math.max(CHART_CONFIG.MIN_HEIGHT, tickCount * CHART_CONFIG.PIXELS_PER_TICK);
}

/**
 * ✅ ReusableLineChart
 * - Toggle visibility of each data series
 * - Works with any data structure that matches the series keys
 * - Supports custom Y-axis range, tooltips, and labels
 */
export function LineChart<T extends Record<string, any>>({
	data,
	series,
	defaultVisible = [],
	yAxisDomain,
	withFilters = false,
}: LineChartProps<T>) {
	const [visibleSeries, setVisibleSeries] = useState<Record<string, boolean>>(
		series.reduce((acc, s) => ({ ...acc, [s.key]: defaultVisible.includes(s.key) }), {} as Record<string, boolean>)
	);

	const toggleSeries = (key: string) => setVisibleSeries((prev) => ({ ...prev, [key]: !prev[key] }));

	// Memoized calculations
	const visibleSeriesKeys = useMemo(
		() => Object.keys(visibleSeries).filter((key) => visibleSeries[key]),
		[visibleSeries]
	);

	const calculatedDomain = useMemo(
		() => calculateDomain(data, visibleSeriesKeys, yAxisDomain),
		[data, visibleSeriesKeys, yAxisDomain]
	);

	// Memoize interval range calculations
	const { totalIntervals, isSmallRange, isLargeRange, isUserChoiceRange } = useMemo(() => {
		const total = calculatedDomain[1] - calculatedDomain[0] + 1;
		const small = total <= CHART_CONFIG.MIN_TICKS_FOR_USER_CHOICE;
		const large = total > CHART_CONFIG.MAX_TICKS_FOR_ALL_INTERVALS;
		return {
			totalIntervals: total,
			isSmallRange: small,
			isLargeRange: large,
			isUserChoiceRange: !small && !large,
		};
	}, [calculatedDomain]);

	const [showAllIntervals, setShowAllIntervals] = useState(() => isSmallRange);

	// Sync state with effective value when range changes to small or large
	useEffect(() => {
		if (isSmallRange && !showAllIntervals) {
			setShowAllIntervals(true);
		} else if (isLargeRange && showAllIntervals) {
			setShowAllIntervals(false);
		}
	}, [isSmallRange, isLargeRange, showAllIntervals]);

	// Determine the effective value (override user choice for small/large ranges)
	const effectiveShowAllIntervals = isSmallRange ? true : isLargeRange ? false : showAllIntervals;

	const yAxisTicks = useMemo(
		() => generateYAxisTicks(calculatedDomain, effectiveShowAllIntervals),
		[calculatedDomain, effectiveShowAllIntervals]
	);

	const dynamicHeight = useMemo(() => calculateDynamicHeight(yAxisTicks.length), [yAxisTicks.length]);

	const formatDate = useCallback((label: string | number) => dayjs(label).format('MMM DD, YYYY'), []);
	const formatValue = useCallback((value: number) => value?.toFixed(1), []);
	const formatLabel = useCallback((label: string) => series.find((s) => s.key === label)?.label || label, [series]);

	// Don't render anything if there's no data or no visible series
	if (data.length === 0 || visibleSeriesKeys.length === 0) {
		return null;
	}

	return (
		<>
			<div className="w-full flex items-center justify-between gap-4 mb-2">
				{/* Interval Display Toggle */}
				<div className="flex items-center gap-2">
					<Checkbox checked={effectiveShowAllIntervals} onChange={setShowAllIntervals} disabled={!isUserChoiceRange} />
					<label
						className={`text-sm ${
							!isUserChoiceRange ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 cursor-pointer'
						}`}
						onClick={() => isUserChoiceRange && setShowAllIntervals(!showAllIntervals)}
					>
						Show all intervals
						{isSmallRange && (
							<span className="ml-1 text-xs">(always on: &lt;={CHART_CONFIG.MIN_TICKS_FOR_USER_CHOICE} intervals)</span>
						)}
						{isLargeRange && (
							<span className="ml-1 text-xs">
								(always off: &gt;{CHART_CONFIG.MAX_TICKS_FOR_ALL_INTERVALS} intervals)
							</span>
						)}
					</label>
				</div>

				{/* Series Filter */}
				{withFilters && (
					<div>
						<FilterMenu
							title="Filter Data Series"
							trigger={
								<button className="px-3 py-2 border rounded-md border-primary text-primary hover:bg-primary hover:text-white text-sm">
									<LucideFilter className="w-4 h-4" />
								</button>
							}
						>
							{series.map((line) => (
								<FilterItem
									key={line.key}
									line={line}
									isChecked={visibleSeries[line.key] ?? false}
									onToggle={() => toggleSeries(line.key)}
								/>
							))}
						</FilterMenu>
					</div>
				)}
			</div>

			{/* Chart */}
			<div className="w-full mt-4 transition-all duration-300 ease-in-out" style={{ height: `${dynamicHeight}px` }}>
				<ResponsiveContainer>
					<RechartsLineChart data={data} margin={CHART_CONFIG.MARGINS}>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis dataKey="date" tickLine={false} tickFormatter={formatDate} />

						<YAxis domain={calculatedDomain} tickLine={true} allowDecimals={false} ticks={yAxisTicks} interval={0} />

						<RechartTooltip
							formatter={(value, name) => [formatValue(value as number), formatLabel(name as string)]}
							labelFormatter={(label) => `Date: ${label}`}
							animationDuration={50}
							animationEasing="ease-in"
						/>

						<Legend formatter={formatLabel} />

						{series.map(
							(line) =>
								visibleSeries[line.key] && (
									<Line
										key={line.key}
										type="monotone"
										dataKey={line.key}
										stroke={line.stroke}
										strokeWidth={CHART_CONFIG.STROKE_WIDTH}
										dot={{ r: CHART_CONFIG.DOT_RADIUS }}
										strokeDasharray={line.strokeDasharray}
										activeDot={{ r: CHART_CONFIG.ACTIVE_DOT_RADIUS }}
									/>
								)
						)}
					</RechartsLineChart>
				</ResponsiveContainer>
			</div>
		</>
	);
}
