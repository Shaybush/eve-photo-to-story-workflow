import { ReactNode } from 'react';

/**
 * Date picker mode - supports single date or range selection
 */
export type DatePickerMode = 'single' | 'range';

/**
 * Available view types for date selection
 */
export type DateView = 'year' | 'month' | 'day';

/**
 * Order for displaying years in year picker
 */
export type YearsOrder = 'asc' | 'desc';

/**
 * Date range object for range picker mode
 */
export interface DateRange {
  from: Date | null;
  to: Date | null;
}

/**
 * Base props shared between DatePicker and DateRangePicker
 */
export interface BaseDatePickerProps {
  /** Label for the input field */
  label?: string | ReactNode;
  /** Minimum selectable date */
  minDate?: Date;
  /** Maximum selectable date */
  maxDate?: Date;
  /** Available views for date selection */
  views?: DateView[];
  /** Initial view to open */
  openTo?: DateView;
  /** Order for year list (ascending or descending) */
  yearsOrder?: YearsOrder;
  /** Show clear button to reset value */
  clearAble?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Error state */
  error?: boolean;
  /** Error message to display */
  errorMessage?: string;
  /** Placeholder text for input */
  placeholder?: string;
}

/**
 * Props for single date picker
 */
export interface DatePickerProps extends BaseDatePickerProps {
  /** Current selected date (for controlled mode) */
  value?: Date | null;
  /** Callback when date changes */
  onChange: (date: Date | null) => void;
  /** Default value for uncontrolled mode */
  defaultValue?: Date;
}

/**
 * Props for date range picker (future implementation)
 */
export interface DateRangePickerProps extends BaseDatePickerProps {
  /** Current selected date range */
  value: DateRange | null;
  /** Callback when range changes */
  onChange: (range: DateRange | null) => void;
  /** Default value for uncontrolled mode */
  defaultValue?: DateRange;
}

/**
 * Internal calendar base props (used by shared components)
 */
export interface CalendarBaseProps extends BaseDatePickerProps {
  /** Picker mode */
  mode: DatePickerMode;
  /** Current value (Date for single, DateRange for range) */
  value?: Date | DateRange | null;
  /** Change handler */
  onChange: ((value: Date | null) => void) | ((value: DateRange | null) => void);
  /** Default value for uncontrolled mode */
  defaultValue?: Date | DateRange;
  /** Title shown in mobile drawer header */
  drawerTitle?: string;
}
