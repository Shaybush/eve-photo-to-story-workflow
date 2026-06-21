'use client';

import { type FC } from 'react';
import { DayPicker, type Matcher } from 'react-day-picker';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';

interface DayPickerViewProps {
  selectedDate: Date | null;
  onDaySelect: (date: Date | undefined) => void;
  month: Date;
  onMonthChange: (month: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  onHeaderClick?: () => void;
}

export const DayPickerView: FC<DayPickerViewProps> = ({
  selectedDate,
  onDaySelect,
  month,
  onMonthChange,
  minDate,
  maxDate,
  onHeaderClick,
}) => {
  const today = new Date();

  // Configure disabled dates matcher
  const getDisabledMatcher = (): Matcher | Matcher[] | undefined => {
    const matchers: Matcher[] = [];
    if (minDate) {
      matchers.push({ before: minDate });
    }
    if (maxDate) {
      matchers.push({ after: maxDate });
    }
    return matchers.length > 0 ? matchers : undefined;
  };

  return (
    <div className="day-picker-calendar">
      {/* Custom header */}
      <div className="date-picker-header">
        <button
          type="button"
          className="date-picker-view-label"
          onClick={onHeaderClick}
          aria-label="Change month and year"
        >
          {format(month, 'MMMM yyyy')}
        </button>

        <div className="date-picker-nav">
          <button
            type="button"
            className="date-picker-nav-btn"
            onClick={() => {
              const newMonth = new Date(month);
              newMonth.setMonth(month.getMonth() - 1);
              onMonthChange(newMonth);
            }}
            disabled={
              minDate
                ? month.getMonth() === minDate.getMonth() &&
                  month.getFullYear() === minDate.getFullYear()
                : false
            }
            aria-label="Previous month"
          >
            <ChevronLeft />
          </button>

          <button
            type="button"
            className="date-picker-nav-btn"
            onClick={() => {
              const newMonth = new Date(month);
              newMonth.setMonth(month.getMonth() + 1);
              onMonthChange(newMonth);
            }}
            disabled={
              maxDate
                ? month.getMonth() === maxDate.getMonth() &&
                  month.getFullYear() === maxDate.getFullYear()
                : false
            }
            aria-label="Next month"
          >
            <ChevronRight />
          </button>
        </div>
      </div>

      {/* react-day-picker */}
      <DayPicker
        mode="single"
        selected={selectedDate || undefined}
        onSelect={onDaySelect}
        month={month}
        onMonthChange={onMonthChange}
        disabled={getDisabledMatcher()}
        modifiers={{
          today: today,
        }}
        showOutsideDays={true}
        formatters={{
          formatWeekdayName: (date) => format(date, 'EEEEE'), // Single letter (S, M, T, W, T, F, S)
        }}
        classNames={{
          months: 'day-picker-months',
          month: 'day-picker-month',
          month_caption: 'hidden', // Hide default caption (we have custom header)
          caption_label: 'hidden',
          nav: 'hidden', // Hide default nav (we have custom nav)
          button_previous: 'hidden',
          button_next: 'hidden',
          month_grid: 'w-full border-collapse',
          weekdays: 'day-picker-weekdays',
          weekday: 'day-picker-weekday',
          week: 'day-picker-grid',
          day: 'day-cell',
          day_button: 'day-cell-button',
          selected: 'day-cell-selected',
          today: 'day-cell-today',
          outside: 'day-cell-outside',
          disabled: 'day-cell-disabled',
          range_middle: 'day-cell-range-middle',
          range_start: 'day-cell-range-start',
          range_end: 'day-cell-range-end',
          hidden: 'hidden',
        }}
      />
    </div>
  );
};
