'use client';

import { forwardRef, useEffect, useState, type ReactNode, type ChangeEvent } from 'react';
import { Calendar, X } from 'lucide-react';
import { format, parse, isValid, isBefore, isAfter, startOfDay } from 'date-fns';

interface DateInputProps {
  value: Date | null;
  onChange: (date: Date | null) => void;
  onTriggerClick: () => void;
  clearAble?: boolean;
  disabled?: boolean;
  error?: boolean;
  placeholder?: string;
  label?: string | ReactNode;
  errorMessage?: string;
  dateFormat?: string;
  minDate?: Date;
  maxDate?: Date;
  readOnly?: boolean;
}

export const DateInput = forwardRef<HTMLInputElement, DateInputProps>(
  (
    {
      value,
      onChange,
      onTriggerClick,
      clearAble = false,
      disabled = false,
      error = false,
      placeholder = 'Select date',
      label,
      errorMessage,
      dateFormat = 'dd/MM/yyyy',
      minDate,
      maxDate,
      readOnly = false,
    },
    ref
  ) => {
    const [inputValue, setInputValue] = useState<string>('');

    // Sync input value with controlled value prop
    useEffect(() => {
      if (value) {
        setInputValue(format(value, dateFormat));
      } else {
        setInputValue('');
      }
    }, [value, dateFormat]);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setInputValue(newValue);

      // Try to parse the input value
      if (newValue.trim() === '') {
        onChange(null);
        return;
      }

      // Attempt to parse the date
      const parsedDate = parse(newValue, dateFormat, new Date());
      if (isValid(parsedDate)) {
        // Validate against min/max dates
        const dateToCheck = startOfDay(parsedDate);

        if (minDate && isBefore(dateToCheck, startOfDay(minDate))) {
          // Date is before minDate - don't update value
          return;
        }

        if (maxDate && isAfter(dateToCheck, startOfDay(maxDate))) {
          // Date is after maxDate - don't update value
          return;
        }

        onChange(parsedDate);
      }
    };

    const handleInputBlur = () => {
      // On blur, format the value if it's a valid date, otherwise reset
      if (value && isValid(value)) {
        setInputValue(format(value, dateFormat));
      } else if (!value) {
        setInputValue('');
      }
    };

    const handleClear = () => {
      setInputValue('');
      onChange(null);
    };

    const showClearButton = clearAble && value && !disabled;

    return (
      <div className="form-group">
        {label && (
          <label className="date-picker-label">
            {label}
          </label>
        )}

        <div className="date-picker-input-wrapper">
          <input
            ref={ref}
            type="text"
            className={`form-input ${error ? 'has-error' : ''}`}
            value={inputValue}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            aria-label={typeof label === 'string' ? label : 'Date input'}
            aria-invalid={error}
            aria-describedby={error && errorMessage ? 'date-picker-error' : undefined}
          />

          <div className="date-picker-icons">
            {showClearButton && (
              <button
                type="button"
                className="date-picker-clear"
                onClick={handleClear}
                aria-label="Clear date"
                tabIndex={-1}
              >
                <X />
              </button>
            )}

            <button
              type="button"
              className="date-picker-trigger"
              onClick={onTriggerClick}
              disabled={disabled}
              aria-label="Open calendar"
              tabIndex={-1}
            >
              <Calendar />
            </button>
          </div>
        </div>

        {error && errorMessage && (
          <span id="date-picker-error" className="date-picker-error">
            {errorMessage}
          </span>
        )}
      </div>
    );
  }
);

DateInput.displayName = 'DateInput';
