'use client';

import { type MouseEvent, type ReactNode, type KeyboardEvent } from 'react';
import { cn } from './lib/utils';
import { Avatar } from './avatar';
import { Badge } from './badge';
import Dropdown from './dropdown';
import type { DropdownItem } from './dropdown';
import { MoreVertical } from 'lucide-react';

export interface PatientCardData {
	id: number;
	first_name: string;
	last_name: string;
	user_id?: number;
	date_of_birth?: string;
	diagnosis?: string;
}

export interface PatientCardProps {
	/** Patient data to display */
	patient: PatientCardData;
	/** Click handler for the card */
	onClick?: () => void;
	/** Optional dropdown menu items (shown in top-right corner) */
	dropdownItems?: DropdownItem[];
	/** Whether to show the date of birth */
	showDateOfBirth?: boolean;
	/** Whether to show the diagnosis badge */
	showDiagnosis?: boolean;
	/** Whether to show the patient ID */
	showPatientId?: boolean;
	/** Custom aria-label for accessibility */
	ariaLabel?: string;
	/** Optional footer content */
	footer?: ReactNode;
	/** Optional className for styling */
	className?: string;
	/** Min height of the card (default: 160px for compact, 200px for full) */
	minHeight?: number;
}

/**
 * Reusable PatientCard component for displaying patient information.
 * Can be used in different contexts (patient list, recording sessions, etc.)
 * by configuring props for different behaviors and displays.
 */
export function PatientCard(props: PatientCardProps) {
	const {
		patient,
		onClick,
		dropdownItems,
		showDateOfBirth = false,
		showDiagnosis = false,
		showPatientId = true,
		ariaLabel,
		footer,
		className,
		minHeight,
	} = props;

	const patientNameInitials = `${patient.first_name[0]}${patient.last_name[0]}`;

	const formatDateOfBirth = (dateString: string) => {
		try {
			const date = new Date(dateString);
			return date.toLocaleDateString();
		} catch {
			return 'N/A';
		}
	};

	const handleClick = () => {
		onClick?.();
	};

	const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
		if ((e.key === 'Enter' || e.key === ' ') && onClick) {
			e.preventDefault();
			onClick();
		}
	};

	const handleDropdownClick = (e: MouseEvent) => {
		e.stopPropagation();
	};

	const defaultAriaLabel = ariaLabel || `View ${patient.first_name} ${patient.last_name}`;
	const hasDropdown = dropdownItems && dropdownItems.length > 0;
	const cardMinHeight = minHeight || (showDiagnosis || footer ? 200 : 160);

	return (
		<div
			className={cn(
				'relative rounded-2xl border bg-white shadow-md hover:border-primary hover:shadow-lg transition-all duration-200 p-6 flex flex-col justify-between group overflow-hidden',
				onClick && 'cursor-pointer',
				className
			)}
			style={{ minHeight: cardMinHeight }}
			onClick={onClick ? handleClick : undefined}
			role={onClick ? 'button' : undefined}
			tabIndex={onClick ? 0 : undefined}
			aria-label={onClick ? defaultAriaLabel : undefined}
			onKeyDown={onClick ? handleKeyDown : undefined}
		>
			{/* Hover indicator */}
			<div className="absolute top-0 left-0 w-full h-1 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />

			{/* Header: Patient Info + Dropdown */}
			<div className="flex justify-between">
				<div className="flex items-center gap-3 flex-1 min-w-0">
					<Avatar initials={patientNameInitials} style={{ width: 50, height: 50 }} />
					<div className="flex-1 min-w-0">
						<h2 className="text-lg font-semibold text-gray-900 truncate">
							{patient.first_name} {patient.last_name}
						</h2>
						{showDateOfBirth && patient.date_of_birth && (
							<p className="text-sm text-gray-500">DOB: {formatDateOfBirth(patient.date_of_birth)}</p>
						)}
						{!showDateOfBirth && showPatientId && patient.user_id && (
							<span className="text-gray-500">ID: {patient.user_id}</span>
						)}
					</div>
				</div>

				{hasDropdown && (
					<div onClick={handleDropdownClick}>
						<Dropdown
							trigger={
								<div className="p-3 bg-gray-100 h-fit rounded-xl cursor-pointer shadow-sm hover:shadow-md">
									<MoreVertical size={16} />
								</div>
							}
							items={dropdownItems}
						/>
					</div>
				)}
			</div>

			{/* Diagnosis Badge */}
			{showDiagnosis && patient.diagnosis && (
				<div className="mt-3">
					<Badge className="bg-green-100 text-gray-900 hover:bg-green-100 rounded-2xl text-sm font-semibold px-4 py-1 border-0">
						{patient.diagnosis.replaceAll('-', ' ')}
					</Badge>
				</div>
			)}

			{/* Footer: Patient ID or custom content */}
			{(showPatientId || footer) && (
				<div className="mt-4">
					{footer || (
						showPatientId &&
						showDateOfBirth &&
						patient.user_id && <span className="text-xs text-gray-400">Patient ID: {patient.user_id}</span>
					)}
				</div>
			)}
		</div>
	);
}

export default PatientCard;
