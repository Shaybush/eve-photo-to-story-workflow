'use client';

import { createContext, useContext, useState, type FC, type ReactNode } from 'react';
import Alert from '@eve-voice-agent/ui/alert';

type AlertType = 'success' | 'error';
const ALERT_TIMEOUT = 5000;

interface AlertData {
	message: ReactNode;
	type: AlertType;
}

interface AlertContextType {
	alert: AlertData | null;
	showAlert: (message: ReactNode, type: AlertType) => void;
	hideAlert: () => void;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export const AlertProvider: FC<{ children: ReactNode }> = ({ children }) => {
	const [alert, setAlert] = useState<AlertData | null>(null);

	const showAlert = (message: ReactNode, type: AlertType) => {
		setAlert({ message, type });
		setTimeout(() => setAlert(null), ALERT_TIMEOUT);
	};

	const hideAlert = () => setAlert(null);

	return (
		<AlertContext.Provider value={{ alert, showAlert, hideAlert }}>
			<Alert alert={alert} hideAlert={hideAlert} />
			{children}
		</AlertContext.Provider>
	);
};

export const useAlert = () => {
	const context = useContext(AlertContext);
	if (!context) throw new Error('useAlert must be used inside AlertProvider');
	return context;
};
