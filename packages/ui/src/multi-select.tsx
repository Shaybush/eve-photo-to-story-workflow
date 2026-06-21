import React, { forwardRef, useMemo } from 'react';
import ReactSelect, {
	Props as ReactSelectProps,
	GroupBase,
	components,
	OptionProps,
	MultiValue,
	ActionMeta,
	MultiValueGenericProps,
} from 'react-select';
import clsx from 'clsx';
import { Checkbox } from './checkbox';
export interface MultiSelectOption {
	value: string;
	label: string;
	isDisabled?: boolean;
}

export interface MultiSelectProps
	extends Omit<
		ReactSelectProps<MultiSelectOption, true, GroupBase<MultiSelectOption>>,
		'isMulti' | 'onChange' | 'value'
	> {
	/** Additional CSS class for the container */
	className?: string;
	/** Error state */
	error?: boolean;
	/** Size variant */
	size?: 'sm' | 'md' | 'lg';
	/** Enable search/filter functionality */
	searchable?: boolean;
	/** Show "Select All" option */
	selectAll?: boolean;
	/** Maximum number of badges to display before showing count */
	maxDisplayedBadges?: number;
	/** Callback when value changes */
	onChange?: (value: readonly MultiSelectOption[] | null) => void;
	/** Current selected values */
	value?: readonly MultiSelectOption[] | null;
} // Custom Option component with checkbox
const CheckboxOption = (props: OptionProps<MultiSelectOption, true, GroupBase<MultiSelectOption>>) => {
	return (
		<components.Option {...props}>
			<div
				className={clsx('multi-select-option', {
					'is-selected': props.isSelected,
					'is-focused': props.isFocused,
					'is-disabled': props.isDisabled,
				})}
			>
				<div className="pointer-events-none">
					<Checkbox checked={props.isSelected} color="primary" />
				</div>
				<span className="multi-select-option-label">{props.label}</span>
			</div>
		</components.Option>
	);
};

export const MultiSelect = forwardRef<any, MultiSelectProps>(
	(
		{
			className,
			error,
			size = 'md',
			searchable = true,
			selectAll = false,
			maxDisplayedBadges,
			onChange,
			value,
			options = [],
			...props
		},
		ref
	) => {
		// Flatten grouped options to get all selectable options
		const selectableOptions = useMemo(() => {
			const flattenOptions = (opts: typeof options): MultiSelectOption[] => {
				return opts.reduce((acc: MultiSelectOption[], option) => {
					if ('options' in option) {
						// It's a group
						return [...acc, ...option.options.filter((opt) => !opt.isDisabled)];
					} else {
						// It's a regular option
						if (!option.isDisabled) {
							acc.push(option);
						}
					}
					return acc;
				}, []);
			};
			return flattenOptions(options);
		}, [options]);

		const allSelected = useMemo(() => {
			if (!value || !selectableOptions.length) return false;
			return selectableOptions.every((option) => value.some((selected) => selected.value === option.value));
		}, [value, selectableOptions]);

		const handleSelectAll = () => {
			if (onChange) {
				if (allSelected) {
					// Deselect all
					onChange([]);
				} else {
					// Select all selectable options
					onChange(selectableOptions);
				}
			}
		};

		// Custom MultiValue container to handle max displayed badges
		const MultiValueContainer = (
			props: MultiValueGenericProps<MultiSelectOption, true, GroupBase<MultiSelectOption>>
		) => {
			const values = value || [];
			const currentIndex = values.findIndex((v) => v.value === props.data.value);
			const maxToShow = maxDisplayedBadges || Infinity;
			const overflow = values.length - maxToShow;

			if (maxDisplayedBadges !== undefined && currentIndex >= maxToShow) {
				if (currentIndex === maxToShow) {
					return (
						<div className="multi-select__multi-value" style={{ margin: '2px' }}>
							<div className="multi-select__multi-value__label" style={{ padding: '3px 8px' }}>
								+{overflow} more
							</div>
						</div>
					);
				}
				return null;
			}
			return <components.MultiValueContainer {...props} />;
		};

		const customComponents = {
			Option: CheckboxOption,
			MultiValueContainer: maxDisplayedBadges !== undefined ? MultiValueContainer : components.MultiValueContainer,
		}; // Add Select All option if enabled
		const MenuList = (menuListProps: any) => {
			return (
				<components.MenuList {...menuListProps}>
					{selectAll && selectableOptions.length > 0 && (
						<div className="multi-select-select-all" onClick={handleSelectAll}>
							<div className="pointer-events-none">
								<Checkbox checked={allSelected} color="primary" />
							</div>
							<span className="multi-select-option-label">Select All</span>
						</div>
					)}
					{menuListProps.children}
				</components.MenuList>
			);
		};

		return (
			<div
				className={clsx(
					'multi-select-container',
					{
						'has-error': error,
						'multi-select-sm': size === 'sm',
						'multi-select-lg': size === 'lg',
					},
					className
				)}
			>
				<ReactSelect
					ref={ref}
					isMulti
					classNamePrefix="multi-select"
					isSearchable={searchable}
					value={value}
					onChange={(newValue: MultiValue<MultiSelectOption>, actionMeta: ActionMeta<MultiSelectOption>) => {
						if (onChange) {
							onChange(newValue ? [...newValue] : null);
						}
					}}
					options={options}
					components={{
						...customComponents,
						MenuList: selectAll ? MenuList : components.MenuList,
					}}
					closeMenuOnSelect={false}
					hideSelectedOptions={false}
					{...props}
				/>
			</div>
		);
	}
);

MultiSelect.displayName = 'MultiSelect';
