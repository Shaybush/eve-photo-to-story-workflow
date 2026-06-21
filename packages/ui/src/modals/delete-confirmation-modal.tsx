'use client';

import { useState, ReactNode } from 'react';
import Modal from './modal';
import { Button } from '../button';
import { AlertTriangle, Trash2, AlertCircle, Info, CheckCircle } from 'lucide-react';

export type DeleteModalIcon = 'warning' | 'danger' | 'info' | 'success' | 'trash';

export interface DeleteConfirmationModalProps {
	isOpen: boolean;
	onClose: () => void;
	onConfirm: () => void;
	title?: string;
	description?: string;
	context?: string;
	icon?: DeleteModalIcon;
	confirmText?: string;
	cancelText?: string;
	confirmVariant?: 'danger' | 'warning' | 'primary';
	isLoading?: boolean;
	loadingText?: string;
	children?: ReactNode;
}

const iconMap = {
	warning: AlertTriangle,
	danger: AlertCircle,
	info: Info,
	success: CheckCircle,
	trash: Trash2,
};

const iconStyles = {
	warning: 'bg-yellow-100 text-yellow-600',
	danger: 'bg-red-100 text-red-600',
	info: 'bg-blue-100 text-blue-600',
	success: 'bg-green-100 text-green-600',
	trash: 'bg-red-100 text-red-600',
};

const buttonVariants = {
	danger: 'bg-red-600 hover:bg-red-700 text-white',
	warning: 'bg-yellow-600 hover:bg-yellow-700 text-white',
	primary: 'bg-blue-600 hover:bg-blue-700 text-white',
};

export const DeleteConfirmationModal = ({
	isOpen,
	onClose,
	onConfirm,
	title = 'Confirm Delete',
	description = 'Are you sure you want to delete this item?',
	context,
	icon = 'warning',
	confirmText = 'Delete',
	cancelText = 'Cancel',
	confirmVariant = 'danger',
	isLoading = false,
	loadingText = 'Deleting...',
	children,
}: DeleteConfirmationModalProps) => {
	const [isDeleting, setIsDeleting] = useState(false);

	const handleConfirm = async () => {
		setIsDeleting(true);
		try {
			await onConfirm();
			onClose();
		} catch (error) {
			console.error('Error in delete confirmation:', error);
		} finally {
			setIsDeleting(false);
		}
	};

	const handleClose = () => {
		if (!isDeleting && !isLoading) {
			onClose();
		}
	};

	const IconComponent = iconMap[icon];
	const iconStyle = iconStyles[icon];
	const buttonStyle = buttonVariants[confirmVariant];

	return (
		<Modal
			isOpen={isOpen}
			onClose={handleClose}
			title={title}
			size="md"
			showCloseButton={true}
			closeOnOverlayClick={!isDeleting && !isLoading}
		>
			<div className="px-6 py-6">
				<div className="flex flex-col items-center text-center">
					<div className="mb-4">
						<div className={`w-16 h-16 rounded-full flex items-center justify-center ${iconStyle}`}>
							<IconComponent className="w-8 h-8" />
						</div>
					</div>

					<h3 className="text-lg font-semibold text-gray-900 mb-3 px-4">{description}</h3>

					{context && <p className="text-sm text-gray-600 leading-relaxed mb-0 px-4 max-w-md">{context}</p>}

					{children && <div className="text-sm text-gray-600 mt-3 px-4">{children}</div>}
				</div>
			</div>

			<div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-center gap-3 rounded-b-lg">
				<Button
					onClick={handleClose}
					disabled={isDeleting || isLoading}
					variant="outline"
					className="px-6 py-2.5 min-w-[100px] border-gray-300 text-gray-700 hover:bg-gray-100"
				>
					{cancelText}
				</Button>
				<Button
					onClick={handleConfirm}
					disabled={isDeleting || isLoading}
					className={`px-6 py-2.5 min-w-[120px] ${buttonStyle} font-medium shadow-sm hover:shadow-md transition-shadow`}
				>
					{isDeleting || isLoading ? loadingText : confirmText}
				</Button>
			</div>
		</Modal>
	);
};
