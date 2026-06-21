'use client';

import { type ReactNode } from 'react';
import { cn } from './lib/utils';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type AlertType = 'success' | 'error';

interface AlertData {
	message: ReactNode;
	type: AlertType;
}

interface AlertProps {
	alert: AlertData | null;
	hideAlert: () => void;
}

export default function Alert({ alert, hideAlert }: AlertProps) {
	return (
		<AnimatePresence>
			{alert && (
				<motion.div
					initial={{ opacity: 0, x: 100 }} // start off-screen to the right
					animate={{ opacity: 1, x: 0 }} // slide into place
					exit={{ opacity: 0, x: 100 }} // slide back out
					transition={{ duration: 0.3, ease: 'easeOut' }}
					className="fixed top-4 right-4 bg-white z-[9999] p-4 rounded-lg shadow-lg text-primary min-w-[300px]"
				>
					<div className="flex items-center justify-between gap-4">
						<div className="flex items-center gap-2">
							<div className={cn('w-1 h-10 rounded-lg', alert.type === 'error' ? 'bg-red-500' : 'bg-green-500')}></div>
							<span>{alert.message}</span>
						</div>

						<X onClick={hideAlert} className="w-4 h-4 cursor-pointer" />
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
