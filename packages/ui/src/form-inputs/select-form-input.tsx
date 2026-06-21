import { Controller } from 'react-hook-form';
import { Select, SelectOption } from '../select';

interface SelectFormInputProps {
	name: string;
	control: any;
	errors: any;
	label: string;
	options: SelectOption[];
	placeholder?: string;
	disabled?: boolean;
	className?: string;
	required?: boolean;
	searchable?: boolean;
	isClearable?: boolean;
	sizeVariant?: 'sm' | 'md' | 'lg';
}

export function SelectFormInput(props: SelectFormInputProps) {
	const {
		name,
		control,
		errors,
		label,
		options,
		placeholder = 'Select an option',
		disabled = false,
		className = '',
		required = false,
		searchable = true,
		isClearable = false,
		sizeVariant = 'md',
	} = props;

	return (
		<div className="form-group">
			<label htmlFor={name} className="form-label">
				{label} {required && <span className="text-red-500">*</span>}
			</label>
			<Controller
				name={name}
				control={control}
				render={({ field }) => (
					<Select
						{...field}
						value={options.find((opt) => opt.value === field.value) || null}
						onChange={(option: SelectOption | null) => field.onChange(option?.value ?? '')}
						options={options}
						placeholder={placeholder}
						isDisabled={disabled}
						error={!!errors[name]}
						searchable={searchable}
						isClearable={isClearable}
						sizeVariant={sizeVariant}
						className={className}
					/>
				)}
			/>
			{errors[name] && (
				<span id={`${name}-error`} className="date-picker-error">
					{errors[name]?.message}
				</span>
			)}
		</div>
	);
}
