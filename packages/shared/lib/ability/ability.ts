import { Ability, AbilityBuilder, AbilityClass } from '@casl/ability';
import { AppAbility } from './types';
import { User } from '../../types/user.type';
import { USER_ROLES } from '../../configs/role.config';

type UserRoleKey = keyof typeof USER_ROLES;
export type UserRole = UserRoleKey extends `${infer N extends number}` ? N : never;

const USER_ROLES_BY_ID = USER_ROLES as unknown as Record<UserRole, string>;

/**
 * Define abilities based on user role
 */
export function defineAbilityFor(user: User | null): AppAbility {
  const { can, cannot, build } = new AbilityBuilder<AppAbility>(
    Ability as AbilityClass<AppAbility>,
  );

  if (!user || !user.role) {
    // No user or no role - no permissions
    return build();
  }

  const role = user.role as UserRole;

  if (!(role in USER_ROLES_BY_ID)) {
    return build();
  }

  const roleLabel = USER_ROLES_BY_ID[role];

  switch (roleLabel) {
    case 'Super Admin':
      // Super Admin: Full access to everything
      can('manage', 'all');
      cannot('navigate', 'PatientDetails');
      break;

    case 'Admin':
      // Admin: Can manage most things except super admin features
      can('manage', 'all');
      cannot('navigate', 'PatientDetails');
      // Restrict access to super admin features
      cannot('read', 'Integrations');
      cannot('create', 'Integrations');
      cannot('update', 'Integrations');
      cannot('delete', 'Integrations');
      cannot('read', 'Subscription');
      cannot('create', 'Subscription');
      cannot('update', 'Subscription');
      cannot('delete', 'Subscription');
      break;

    case 'Practitioner':
      // Practitioner: Can view and manage patients, resources, and their own data
      can('read', 'Dashboard');
      can('read', 'Patients');
      can('create', 'Patients');
      can('update', 'Patients');
      can('read', 'PatientDetails');
      can('update', 'PatientDetails');
      can('read', 'Resources');
      // Recording Sessions - full CRUD for practitioners
      can('read', 'RecordingSessions');
      can('create', 'RecordingSessions');
      can('update', 'RecordingSessions');
      can('delete', 'RecordingSessions');
      can('read', 'PatientSymptoms');
      can('create', 'PatientSymptoms');
      can('update', 'PatientSymptoms');
      can('delete', 'PatientSymptoms');
      can('read', 'PatientActivities');
      can('create', 'PatientActivities');
      can('update', 'PatientActivities');
      can('delete', 'PatientActivities');
      can('read', 'PatientTests');
      can('create', 'PatientTests');
      can('update', 'PatientTests');
      can('read', 'Programs');
      can('create', 'Programs');
      can('update', 'Programs');
      can('read', 'GeneralSettings');
      cannot('read', 'BusinessInformation');
      cannot('create', 'BusinessInformation');
      cannot('update', 'BusinessInformation');
      cannot('delete', 'BusinessInformation');
      cannot('read', 'Users');
      cannot('read', 'Practitioners');
      cannot('read', 'Integrations');
      cannot('read', 'Subscription');
      cannot('read', 'Reports');
      cannot('read', 'DataImports');
      cannot('read', 'DataExports');
      cannot('read', 'Documents');
      cannot('navigate', 'PatientDetails');
      break;

    case 'Patient':
      // Patient: Can only view their own data
      can('read', 'PatientDetails');
      can('navigate', 'PatientDetails');
      can('read', 'PatientSymptoms');
      can('read', 'PatientActivities');
      can('read', 'PatientTests');
      can('read', 'Programs');
      // Cannot access anything else
      cannot('read', 'Dashboard');
      cannot('read', 'Patients');
      cannot('read', 'Resources');
      cannot('read', 'Settings');
      break;

    default:
      // Unknown role - no permissions
      cannot('navigate', 'PatientDetails');
      break;
  }

  return build();
}

/**
 * Create a new ability instance
 */
export function createAbility(user: User | null): AppAbility {
  return defineAbilityFor(user);
}
