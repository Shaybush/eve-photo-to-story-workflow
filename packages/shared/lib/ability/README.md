# CASL Authorization Guide

This project uses [CASL](https://casl.js.org/) for role-based authorization. CASL provides a powerful and flexible way to manage permissions across the application.

## Overview

CASL authorization is configured for roles:

- **1** - Practitioner
- **2** - Patient
- **3** - Super Admin
- **4** - Admin

## Usage

### Using the `Can` Component

The `Can` component is used for conditional rendering based on permissions:

```tsx
import { Can } from '@/components/auth/Can';

// Simple usage
<Can action="read" subject="Dashboard">
  <Dashboard />
</Can>

// With fallback
<Can
  action="update"
  subject="Patients"
  fallback={<div>You don't have permission to edit patients</div>}
>
  <EditPatientForm />
</Can>

// Using Cannot component
<Can action="read" subject="Settings" not>
  <div>Settings are not available for your role</div>
</Can>
```

### Using the `useCan` Hook

Check permissions programmatically:

```tsx
import { useCan } from '@/hooks/useCan';

function MyComponent() {
  const canEditPatients = useCan('update', 'Patients');
  const canViewReports = useCan('read', 'Reports');

  if (canEditPatients) {
    // Show edit button
  }

  return <div>{canViewReports && <ReportsSection />}</div>;
}
```

### Using Multiple Permissions

Check multiple permissions at once:

```tsx
import { useCanMany } from '@/hooks/useCan';

function MyComponent() {
  const permissions = useCanMany({
    canEditPatients: ['update', 'Patients'],
    canDeletePatients: ['delete', 'Patients'],
    canViewReports: ['read', 'Reports'],
  });

  return (
    <div>
      {permissions.canEditPatients && <EditButton />}
      {permissions.canDeletePatients && <DeleteButton />}
      {permissions.canViewReports && <Reports />}
    </div>
  );
}
```

### Using `useAbility` Hook Directly

For advanced use cases, access the ability instance directly:

```tsx
import { useAbility } from '@/context/AbilityContext';

function MyComponent() {
  const ability = useAbility();

  // Check permission
  if (ability.can('read', 'Dashboard')) {
    // Do something
  }

  // Check multiple conditions
  if (ability.can('update', 'Patients') && ability.cannot('delete', 'Patients')) {
    // Can edit but not delete
  }
}
```

## Available Actions

- `create` - Create new resources
- `read` / `view` - View/read resources
- `update` / `edit` - Update existing resources
- `delete` - Delete resources
- `manage` - All actions (full control)
- `export` - Export data
- `import` - Import data

## Available Subjects (Resources)

- `all` - All resources
- `Dashboard` - Dashboard access
- `Patients` - Patient management
- `PatientDetails` - Patient detail pages
- `Resources` - Resource pages (Protocols, Getting Started, etc.)
- `Settings` - Settings pages
- `GeneralSettings` - General settings
- `BusinessInformation` - Business information
- `Users` - User management
- `Practitioners` - Practitioner management
- `Integrations` - Integration settings
- `Subscription` - Subscription management
- `Reports` - Reports access
- `DataImports` - Data import functionality
- `DataExports` - Data export functionality
- `Documents` - Document management
- `PatientSymptoms` - Patient symptoms
- `PatientActivities` - Patient activities
- `PatientTests` - Patient tests
- `Programs` - Program management

## Role Permissions

### Super Admin (Role 3)

- Full access to everything (`manage all`)

### Admin (Role 4)

- Full access except:
  - Integrations
  - Subscription management

### Practitioner (Role 1)

- Can read Dashboard
- Can create, read, update Patients
- Can read and update PatientDetails
- Can read Resources
- Can manage PatientSymptoms, PatientActivities, PatientTests, Programs
- Can read GeneralSettings
- Cannot access: BusinessInformation, Users, Practitioners, Integrations, Subscription, Reports, DataImports, DataExports, Documents

### Patient (Role 2)

- Can only read their own data:
  - PatientDetails
  - PatientSymptoms
  - PatientActivities
  - PatientTests
  - Programs
- Cannot access: Dashboard, Patients, Resources, Settings

## Adding New Permissions

To add new permissions, update the `defineAbilityFor` function in `client/lib/ability/ability.ts`:

```tsx
case ROLES.PRACTITIONER:
  // Add new permission
  can('read', 'NewResource');
  can('create', 'NewResource');
  break;
```

Don't forget to add the new subject to the `Subjects` type in `client/lib/ability/types.ts`.
