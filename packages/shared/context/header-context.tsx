import { createContext, useContext, useState, type FC, type ReactNode } from 'react';

interface HeaderContextType {
	title: string | null;
	rightSide?: ReactNode;
	setTitle: (title: string) => void;
	clearAll: () => void;
}

const HeaderContext = createContext<HeaderContextType | undefined>(undefined);

export const HeaderProvider: FC<{ children: ReactNode }> = ({ children }) => {
	const [title, setTitle] = useState<string | null>(null);

	const clearAll = () => {
		setTitle(null);
	};

	return <HeaderContext.Provider value={{ title, setTitle, clearAll }}>{children}</HeaderContext.Provider>;
};

export const useHeader = () => {
	const context = useContext(HeaderContext);
	if (!context) throw new Error('useHeader must be used inside HeaderProvider');
	return context;
};
