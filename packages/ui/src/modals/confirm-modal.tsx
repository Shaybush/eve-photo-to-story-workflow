'use client';

import { FC } from 'react';
import { Button } from '../button';
import Modal from './modal';

interface ConfirmModalProps {
	isOpen: boolean;
	onClose: () => void;
	onConfirm: () => void | Promise<void>;
	title?: string;
	description?: string;
	confirmText?: string;
	cancelText?: string;
	loading?: boolean;
}

const ConfirmModal: FC<ConfirmModalProps> = ({
	isOpen,
	onClose,
	onConfirm,
	title = 'Are you sure?',
	description = 'This action cannot be undone.',
	confirmText = 'Confirm',
	cancelText = 'Cancel',
	loading = false,
}) => {
	return (
		<Modal isOpen={isOpen} onClose={onClose} title={title}>
			<div className="modal-content modal-content-spaced">
				<p>{description}</p>
				<div className="modal-actions">
					<Button variant="outline" onClick={onClose} disabled={loading}>
						{cancelText}
					</Button>
					<Button variant="destructive" onClick={onConfirm} disabled={loading} loading={loading}>
						{confirmText}
					</Button>
				</div>
			</div>
		</Modal>
	);
};

export default ConfirmModal;
