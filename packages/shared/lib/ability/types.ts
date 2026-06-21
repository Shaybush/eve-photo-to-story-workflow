import { AbilityBuilder, PureAbility } from '@casl/ability';
import { User } from '../../types/user.type';

// Define actions that can be performed
export type Actions =
  | 'create'
  | 'read'
  | 'update'
  | 'delete'
  | 'manage' // manage = all actions
  | 'view' // alias for read
  | 'edit' // alias for update
  | 'navigate'
  | 'export'
  | 'import';

// Define subjects (resources) that can be acted upon
export type Subjects =
  | 'all' // all subjects
  | 'Dashboard'
  | 'Patients'
  | 'PatientDetails'
  | 'RecordingSessions'
  | 'Resources' // Getting Started, Protocols, Reference List, Exercise Prescription
  | 'Settings'
  | 'GeneralSettings'
  | 'BusinessInformation'
  | 'Users'
  | 'Practitioners'
  | 'Integrations'
  | 'Subscription'
  | 'Reports'
  | 'DataImports'
  | 'DataExports'
  | 'Documents'
  | 'PatientSymptoms'
  | 'PatientActivities'
  | 'PatientTests'
  | 'Programs'
  | User;

export type AppAbility = PureAbility<[Actions, Subjects]>;

// Helper type for creating abilities
export type AppAbilityBuilder = AbilityBuilder<AppAbility>;
