'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { createAbility, type AppAbility } from '../lib/ability';
import { useSelector } from 'react-redux';
import { userDataSelector } from '../store/slices/user/selectors';

const initialValue = {} as AppAbility;

const AbilityContext = createContext<AppAbility>(initialValue);

export function AbilityProvider({ children }: { children: ReactNode }) {
	const user = useSelector(userDataSelector);

	const ability = useMemo(() => createAbility(user), [user]);

	return <AbilityContext.Provider value={ability}>{children}</AbilityContext.Provider>;
}

export function useAbility() {
	const context = useContext(AbilityContext);

	if (context === undefined) {
		throw new Error('useAbility must be used within an AbilityProvider');
	}
	return context;
}
