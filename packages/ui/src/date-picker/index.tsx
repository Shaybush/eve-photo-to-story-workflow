'use client';

import { type FC } from 'react';
import { CalendarBase } from './calendar-base';
import type { DatePickerProps as DatePickerPropsType } from './types';

/**
 * DatePicker component for selecting a single date
 */
export const DatePicker: FC<DatePickerPropsType> = (props) => {
  return <CalendarBase {...props} mode="single" />;
};

export type DatePickerProps = DatePickerPropsType;
export default DatePicker;
