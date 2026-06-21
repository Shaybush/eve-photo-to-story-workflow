'use client';

import { type FC, type KeyboardEvent } from 'react';
import { getMonth, getYear, setMonth, isBefore, isAfter, startOfMonth, endOfMonth } from 'date-fns';

interface MonthPickerViewProps {
  selectedDate: Date;
  currentDate: Date;
  onMonthSelect: (month: number) => void;
  minDate?: Date;
  maxDate?: Date;
  onHeaderClick?: () => void;
}

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export const MonthPickerView: FC<MonthPickerViewProps> = ({
  selectedDate,
  currentDate,
  onMonthSelect,
  minDate,
  maxDate,
  onHeaderClick,
}) => {
  const selectedMonth = getMonth(selectedDate);
  const selectedYear = getYear(selectedDate);
  const currentMonth = getMonth(currentDate);
  const currentYear = getYear(currentDate);

  const handleMonthClick = (monthIndex: number) => {
    onMonthSelect(monthIndex);
  };

  const handleKeyDown = (e: KeyboardEvent, monthIndex: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onMonthSelect(monthIndex);
    }
  };

  const isMonthDisabled = (monthIndex: number): boolean => {
    // Create a date for the first and last day of this month
    const monthDate = setMonth(selectedDate, monthIndex);
    const monthStart = startOfMonth(monthDate);
    const monthEnd = endOfMonth(monthDate);

    // Check if the entire month is before minDate
    if (minDate && isAfter(minDate, monthEnd)) {
      return true;
    }

    // Check if the entire month is after maxDate
    if (maxDate && isBefore(maxDate, monthStart)) {
      return true;
    }

    return false;
  };

  return (
    <>
      <div className="date-picker-header">
        <button
          type="button"
          className="date-picker-view-label"
          onClick={onHeaderClick}
          aria-label="Change year"
        >
          {selectedYear}
        </button>
      </div>
      <div className="month-picker-grid" role="grid" aria-label="Month picker">
        {MONTHS.map((monthName, monthIndex) => {
        const isSelected = monthIndex === selectedMonth && selectedYear === getYear(selectedDate);
        const isCurrent = monthIndex === currentMonth && selectedYear === currentYear;
        const isDisabled = isMonthDisabled(monthIndex);

        let className = 'month-cell';
        if (isSelected) className += ' month-cell-selected';
        if (isCurrent) className += ' month-cell-current';
        if (isDisabled) className += ' month-cell-disabled';

        return (
          <button
            key={monthIndex}
            type="button"
            className={className}
            onClick={() => handleMonthClick(monthIndex)}
            onKeyDown={(e) => handleKeyDown(e, monthIndex)}
            disabled={isDisabled}
            aria-label={`${monthName} ${selectedYear}`}
            aria-selected={isSelected}
            aria-current={isCurrent ? 'date' : undefined}
            role="gridcell"
          >
            {monthName}
          </button>
        );
      })}
      </div>
    </>
  );
};
