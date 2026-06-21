'use client';

import { useEffect, useRef, type FC, type KeyboardEvent } from 'react';
import { getYear } from 'date-fns';
import type { YearsOrder } from './types';

interface YearPickerViewProps {
  selectedYear: number;
  currentYear: number;
  onYearSelect: (year: number) => void;
  minDate?: Date;
  maxDate?: Date;
  yearsOrder?: YearsOrder;
}

export const YearPickerView: FC<YearPickerViewProps> = ({
  selectedYear,
  currentYear,
  onYearSelect,
  minDate,
  maxDate,
  yearsOrder = 'desc',
}) => {
  const selectedYearRef = useRef<HTMLButtonElement>(null);

  // Generate year range (100 years)
  const minYear = minDate ? getYear(minDate) : currentYear - 100;
  const maxYear = maxDate ? getYear(maxDate) : currentYear + 100;

  const years: number[] = [];
  for (let year = minYear; year <= maxYear; year++) {
    years.push(year);
  }

  // Sort based on yearsOrder
  const sortedYears = yearsOrder === 'desc' ? years.reverse() : years;

  // Scroll selected year into view on mount
  useEffect(() => {
    if (selectedYearRef.current) {
      selectedYearRef.current.scrollIntoView({
        block: 'center',
        behavior: 'smooth',
      });
    }
  }, []);

  const handleYearClick = (year: number) => {
    onYearSelect(year);
  };

  const handleKeyDown = (e: KeyboardEvent, year: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onYearSelect(year);
    }
  };

  const isYearDisabled = (year: number): boolean => {
    if (minDate && year < getYear(minDate)) return true;
    if (maxDate && year > getYear(maxDate)) return true;
    return false;
  };

  return (
    <>
      <div className="date-picker-header">
        <div className="date-picker-view-label" style={{ cursor: 'default' }}>
          Select Year
        </div>
      </div>
      <div className="year-picker-grid" role="grid" aria-label="Year picker">
        {sortedYears.map((year) => {
        const isSelected = year === selectedYear;
        const isCurrent = year === currentYear;
        const isDisabled = isYearDisabled(year);

        let className = 'year-cell';
        if (isSelected) className += ' year-cell-selected';
        if (isCurrent) className += ' year-cell-current';
        if (isDisabled) className += ' year-cell-disabled';

        return (
          <button
            key={year}
            ref={isSelected ? selectedYearRef : null}
            type="button"
            className={className}
            onClick={() => handleYearClick(year)}
            onKeyDown={(e) => handleKeyDown(e, year)}
            disabled={isDisabled}
            aria-label={`Year ${year}`}
            aria-selected={isSelected}
            aria-current={isCurrent ? 'date' : undefined}
            role="gridcell"
          >
            {year}
          </button>
        );
      })}
      </div>
    </>
  );
};
