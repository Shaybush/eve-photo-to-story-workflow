import { useAbility } from '../context';
import { Actions, Subjects } from '../lib/ability';

/**
 * Hook to check if user can perform an action on a subject
 *
 * @example
 * const canEditPatients = useCan('update', 'Patients');
 * const canViewDashboard = useCan('read', 'Dashboard');
 */
export function useCan(action: Actions, subject: Subjects): boolean {
	const ability = useAbility();
	return ability.can(action, subject);
}

/**
 * Hook to check multiple permissions
 *
 * @example
 * const { canEditPatients, canDeletePatients, canViewReports } = useCanMany({
 *   canEditPatients: ['update', 'Patients'],
 *   canDeletePatients: ['delete', 'Patients'],
 *   canViewReports: ['read', 'Reports'],
 * });
 */
export function useCanMany(permissions: Record<string, [Actions, Subjects]>) {
	const ability = useAbility();

	return Object.entries(permissions).reduce(
		(acc, [key, [action, subject]]) => {
			acc[key] = ability.can(action, subject);
			return acc;
		},
		{} as Record<string, boolean>
	);
}
