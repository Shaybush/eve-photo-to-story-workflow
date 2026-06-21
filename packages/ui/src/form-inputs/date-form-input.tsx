import { Controller } from 'react-hook-form';
import { DatePicker, DatePickerProps } from '../date-picker';

interface DateFormInputProps extends Omit<DatePickerProps, 'value' | 'onChange' | 'defaultValue'> {
  name: string;
  control: any;
  errors: any;
}

export function DateFormInput({
  name,
  control,
  errors,
  label,
  ...datePickerProps
}: DateFormInputProps) {
  return (
    <div className="form-group">
      <Controller
        name={name}
        control={control}
        render={({ field: { value, onChange } }) => (
          <DatePicker
            label={
              <>
                {label} <span className="text-red-500">*</span>
              </>
            }
            value={value instanceof Date ? value : null}
            onChange={onChange}
            error={!!errors[name]}
            errorMessage={errors[name]?.message}
            {...datePickerProps}
          />
        )}
      />
    </div>
  );
}

