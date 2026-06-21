import { Controller } from 'react-hook-form';
import { MultiSelect, MultiSelectOption } from '../multi-select';

type OptionGroup = {
	label: string;
	options: MultiSelectOption[];
};

interface MultiSelectFormInputProps {
	name: string;
	control: any;
	errors: any;
	label: string;
	options: MultiSelectOption[] | OptionGroup[];
	placeholder?: string;
	disabled?: boolean;
	className?: string;
	required?: boolean;
	searchable?: boolean;
	isClearable?: boolean;
	selectAll?: boolean;
	size?: 'sm' | 'md' | 'lg';
	/** Transform form value to MultiSelect value format */
	valueTransform?: (formValue: any, options: MultiSelectOption[] | OptionGroup[]) => MultiSelectOption[];
	/** Transform MultiSelect selection to form value format */
	onChangeTransform?: (selectedOptions: readonly MultiSelectOption[] | null) => any;
}

export function MultiSelectFormInput(props: MultiSelectFormInputProps) {
	const {
		name,
		control,
		errors,
		label,
		options,
		placeholder = 'Select options',
		disabled = false,
		className = '',
		required = false,
		searchable = true,
		isClearable = false,
		selectAll = false,
		size = 'md',
		valueTransform,
		onChangeTransform,
	} = props;

	// Helper to flatten grouped options
	const flattenOptions = (opts: MultiSelectOption[] | OptionGroup[]): MultiSelectOption[] => {
		if (opts.length === 0) return [];
		const firstOpt = opts[0];
		// Check if it's grouped options
		if (firstOpt && 'options' in firstOpt) {
			return (opts as OptionGroup[]).flatMap((group) => group.options);
		}
		return opts as MultiSelectOption[];
	};

	// Default value transform: find options matching form values (assumes form stores array of values)
	const defaultValueTransform = (formValue: any): MultiSelectOption[] => {
		if (!formValue || !Array.isArray(formValue)) return [];
		const flatOptions = flattenOptions(options);
		return formValue
			.map((val: any) => flatOptions.find((opt) => opt.value === String(val)))
			.filter((opt): opt is MultiSelectOption => opt !== undefined);
	};

	// Default onChange transform: extract values from selected options
	const defaultOnChangeTransform = (selectedOptions: readonly MultiSelectOption[] | null): any => {
		if (!selectedOptions) return [];
		return selectedOptions.map((opt) => opt.value);
	};

	const transformValue = valueTransform || defaultValueTransform;
	const transformOnChange = onChangeTransform || defaultOnChangeTransform;

	return (
		<div className="form-group">
			<label htmlFor={name} className="form-label">
				{label} {required && <span className="text-red-500">*</span>}
			</label>
			<Controller
				name={name}
				control={control}
				render={({ field }) => (
					<MultiSelect
						{...field}
						value={transformValue(field.value, options)}
						onChange={(selected) => field.onChange(transformOnChange(selected))}
						options={options}
						placeholder={placeholder}
						isDisabled={disabled}
						error={!!errors[name]}
						searchable={searchable}
						isClearable={isClearable}
						selectAll={selectAll}
						size={size}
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
