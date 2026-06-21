import { forwardRef } from 'react';
import ReactSelect, { type Props as ReactSelectProps, type GroupBase } from 'react-select';
import clsx from 'clsx';

export interface SelectOption {
	value: string;
	label: string;
	isDisabled?: boolean;
}

export interface SelectProps
	extends Omit<ReactSelectProps<SelectOption, false, GroupBase<SelectOption>>, 'isMulti'> {
	/** Additional CSS class for the container */
	className?: string;
	/** Error state */
	error?: boolean;
	/** Size variant */
	sizeVariant?: 'sm' | 'md' | 'lg';
	/** Enable search/filter functionality */
	searchable?: boolean;
}

export const Select = forwardRef<any, SelectProps>((props, ref) => {
	const { className, error, sizeVariant = 'md', searchable = true, ...reactSelectProps } = props;

	return (
		<div
			className={clsx(
				'select-container',
				{
					'has-error': error,
					'select-sm': sizeVariant === 'sm',
					'select-lg': sizeVariant === 'lg',
				},
				className
			)}
		>
			<ReactSelect ref={ref} classNamePrefix="select" isSearchable={searchable} {...reactSelectProps} />
		</div>
	);
});

Select.displayName = 'Select';
