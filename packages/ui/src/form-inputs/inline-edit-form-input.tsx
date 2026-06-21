'use client';

import { Controller, type Control, type FieldErrors } from 'react-hook-form';
import { InlineEdit } from '../inline-edit';
import { cn } from '../lib/utils';

interface InlineEditFormInputProps {
  name: string;
  control: Control<any>;
  errors: FieldErrors;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  validate?: (value: string) => string | null;
  required?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function InlineEditFormInput({
  name,
  control,
  errors,
  label,
  placeholder,
  disabled = false,
  className,
  validate,
  required = false,
  size = 'md',
}: InlineEditFormInputProps) {
  const error = errors[name];

  return (
    <div className={cn('form-group', className)}>
      {label && (
        <label htmlFor={name} className="form-label">
          {label}
          {required && <span className="text-danger">*</span>}
        </label>
      )}
      <Controller
        name={name}
        control={control}
        render={({ field: { value, onChange } }) => (
          <InlineEdit
            value={value ?? ''}
            onSave={onChange}
            placeholder={placeholder}
            disabled={disabled}
            validate={validate}
            size={size}
          />
        )}
      />
      {error && (
        <span className="form-error">
          {error.message as string}
        </span>
      )}
    </div>
  );
}
