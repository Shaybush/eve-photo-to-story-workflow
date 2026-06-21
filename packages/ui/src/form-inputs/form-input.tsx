import { Controller } from 'react-hook-form';

export function FormInput({ name, control, errors, label, disabled = false, type = 'text', placeholder, required = true }: any) {
  return (
    <div className="form-group">
      <label htmlFor={name} className="form-label block text-sm font-semibold text-primary">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <Controller
        name={name}
        control={control}
        render={({ field: { value, onChange } }) => (
          <input
            value={!value ? '' : value}
            onChange={(v) => onChange(type == 'number' ? Number(v.target.value) : v.target.value)}
            id={name}
            type={type}
            placeholder={placeholder}
            className={`form-input ${errors[name] ? 'has-error' : ''}`}
            disabled={disabled}
          />
        )}
      />
      {errors[name] && <span id="date-picker-error" className="date-picker-error">
            {errors[name].message}
          </span>}
    </div>
  );
}
