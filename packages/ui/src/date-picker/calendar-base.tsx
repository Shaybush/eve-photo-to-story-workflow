'use client';

import { useState, useEffect, useCallback, type FC } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { getYear, setYear, setMonth } from 'date-fns';
import { DateInput } from './date-input';
import { YearPickerView } from './year-picker-view';
import { MonthPickerView } from './month-picker-view';
import { DayPickerView } from './day-picker-view';
import { useIsMobile } from '../use-mobile';
import { Drawer, DrawerContent } from '../drawer';
import type { CalendarBaseProps, DateView } from './types';

export const CalendarBase: FC<CalendarBaseProps> = ({
	mode,
	value,
	onChange,
	defaultValue,
	label,
	minDate,
	maxDate,
	views = ['year', 'month', 'day'],
	openTo = 'day',
	yearsOrder = 'desc',
	clearAble = false,
	disabled = false,
	error = false,
	errorMessage,
	placeholder,
	drawerTitle,
}) => {
	// Only support single mode for now (range will be added later)
	if (mode !== 'single') {
		throw new Error('Only single mode is currently supported');
	}

	const isMobile = useIsMobile();

	// Support both controlled and uncontrolled modes
	const isControlled = value !== undefined;
	const [internalValue, setInternalValue] = useState<Date | null>((defaultValue as Date | undefined) || null);

	const dateValue = isControlled ? (value as Date | null) : internalValue;
	const dateOnChange = useCallback(
		(date: Date | null) => {
			if (!isControlled) {
				setInternalValue(date);
			}
			(onChange as (date: Date | null) => void)?.(date);
		},
		[isControlled, onChange]
	);

	// Popover/Drawer open state
	const [isOpen, setIsOpen] = useState(false);

	// Current view state (year, month, or day)
	const [currentView, setCurrentView] = useState<DateView>(openTo);

	// Calendar month (for day picker navigation)
	const [calendarMonth, setCalendarMonth] = useState<Date>(dateValue || new Date());

	// Mobile pending date (selection before confirming with Save)
	const [pendingDate, setPendingDate] = useState<Date | null>(null);

	// Sync calendar month with value changes
	useEffect(() => {
		if (dateValue) {
			setCalendarMonth(dateValue);
		}
	}, [dateValue]);

	// Reset pending date when opening drawer on mobile
	useEffect(() => {
		if (isOpen && isMobile) {
			setPendingDate(dateValue);
		}
	}, [isOpen, isMobile, dateValue]);

	// Handle year selection
	const handleYearSelect = useCallback(
		(year: number) => {
			const newDate = setYear(calendarMonth, year);
			setCalendarMonth(newDate);

			// Determine next view based on available views
			if (views.includes('month')) {
				setCurrentView('month');
			} else if (views.includes('day')) {
				setCurrentView('day');
			} else {
				// If only year view is available, select the date and close
				const selectedDate = setYear(dateValue || new Date(), year);
				if (isMobile) {
					setPendingDate(selectedDate);
				} else {
					dateOnChange(selectedDate);
					setIsOpen(false);
				}
			}
		},
		[calendarMonth, views, dateValue, dateOnChange, isMobile]
	);

	// Handle month selection
	const handleMonthSelect = useCallback(
		(month: number) => {
			const newDate = setMonth(calendarMonth, month);
			setCalendarMonth(newDate);

			// Determine next view
			if (views.includes('day')) {
				setCurrentView('day');
			} else {
				// If only year/month views are available, select the date and close
				const selectedDate = setMonth(dateValue || new Date(), month);
				if (isMobile) {
					setPendingDate(selectedDate);
				} else {
					dateOnChange(selectedDate);
					setIsOpen(false);
				}
			}
		},
		[calendarMonth, views, dateValue, dateOnChange, isMobile]
	);

	// Handle day selection
	const handleDaySelect = useCallback(
		(date: Date | undefined) => {
			if (date) {
				if (isMobile) {
					// On mobile, store as pending and don't close
					setPendingDate(date);
				} else {
					// On desktop, apply immediately and close
					dateOnChange(date);
					setIsOpen(false);
				}
			}
		},
		[dateOnChange, isMobile]
	);

	// Handle mobile Save button
	const handleMobileSave = useCallback(() => {
		if (pendingDate) {
			dateOnChange(pendingDate);
		}
		setIsOpen(false);
	}, [pendingDate, dateOnChange]);

	// Handle mobile Remove button
	const handleMobileRemove = useCallback(() => {
		dateOnChange(null);
		setPendingDate(null);
		setIsOpen(false);
	}, [dateOnChange]);

	// Handle input trigger click
	const handleTriggerClick = () => {
		if (!disabled) {
			setIsOpen(!isOpen);
			// Reset to initial view when opening
			if (!isOpen) {
				setCurrentView(openTo);
			}
		}
	};

	// Handle header click in day view (go back to year or month view)
	const handleHeaderClick = () => {
		// Navigate back through views
		if (currentView === 'day' && views.includes('month')) {
			setCurrentView('month');
		} else if ((currentView === 'day' || currentView === 'month') && views.includes('year')) {
			setCurrentView('year');
		}
	};

	// Handle ESC key to close popover
	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape' && isOpen) {
				setIsOpen(false);
			}
		};

		if (isOpen) {
			document.addEventListener('keydown', handleKeyDown);
		}

		return () => {
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [isOpen]);

	// Render current view
	const renderView = (selectedDate: Date | null) => {
		const currentYear = getYear(new Date());
		const selectedYear = getYear(calendarMonth);
		const currentDate = new Date();

		switch (currentView) {
			case 'year':
				return (
					<YearPickerView
						selectedYear={selectedYear}
						currentYear={currentYear}
						onYearSelect={handleYearSelect}
						minDate={minDate}
						maxDate={maxDate}
						yearsOrder={yearsOrder}
					/>
				);

			case 'month':
				return (
					<MonthPickerView
						selectedDate={calendarMonth}
						currentDate={currentDate}
						onMonthSelect={handleMonthSelect}
						minDate={minDate}
						maxDate={maxDate}
						onHeaderClick={views.includes('year') ? handleHeaderClick : undefined}
					/>
				);

			case 'day':
				return (
					<DayPickerView
						selectedDate={selectedDate}
						onDaySelect={handleDaySelect}
						month={calendarMonth}
						onMonthChange={setCalendarMonth}
						minDate={minDate}
						maxDate={maxDate}
						onHeaderClick={views.length > 1 ? handleHeaderClick : undefined}
					/>
				);

			default:
				return null;
		}
	};

	// Render the date input (shared between mobile and desktop)
	const renderDateInput = () => (
		<DateInput
			value={dateValue}
			onChange={dateOnChange}
			onTriggerClick={handleTriggerClick}
			clearAble={clearAble}
			disabled={disabled}
			error={error}
			errorMessage={errorMessage}
			placeholder={placeholder}
			label={label}
			minDate={minDate}
			maxDate={maxDate}
			readOnly={isMobile}
		/>
	);

	// Mobile drawer header with Remove / Title / Save
	const renderMobileDrawerHeader = () => (
		<div className="date-picker-drawer-header">
			<button type="button" className="date-picker-drawer-remove" onClick={handleMobileRemove}>
				Remove
			</button>
			<span className="date-picker-drawer-title">
				{drawerTitle || (typeof label === 'string' ? label : 'Select Date')}
			</span>
			<button type="button" className="date-picker-drawer-save" onClick={handleMobileSave} disabled={!pendingDate}>
				Save
			</button>
		</div>
	);

	// Mobile: Use bottom drawer
	if (isMobile) {
		return (
			<>
				<div onClick={handleTriggerClick}>{renderDateInput()}</div>
				<Drawer open={isOpen} onOpenChange={setIsOpen} direction="bottom">
					<DrawerContent direction="bottom" showDragHandle>
						{renderMobileDrawerHeader()}
						<div className="date-picker-drawer-content">{renderView(pendingDate)}</div>
					</DrawerContent>
				</Drawer>
			</>
		);
	}

	// Desktop: Use popover
	return (
		<Popover.Root open={isOpen} onOpenChange={setIsOpen}>
			<Popover.Trigger asChild>
				<div>{renderDateInput()}</div>
			</Popover.Trigger>

			<Popover.Portal>
				<Popover.Content
					className="date-picker-popover"
					align="start"
					sideOffset={8}
					collisionPadding={16}
					avoidCollisions={false}
					onOpenAutoFocus={(e) => {
						// Prevent auto focus on popover content
						e.preventDefault();
					}}
				>
					{renderView(dateValue)}
				</Popover.Content>
			</Popover.Portal>
		</Popover.Root>
	);
};
