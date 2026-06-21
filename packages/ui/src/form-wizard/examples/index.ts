// Export all example components
export { BasicOnboardingExample } from './BasicOnboardingExample';
export { PatientWizardExample } from './PatientWizardExample';
export { ReactHookFormExample } from './ReactHookFormExample';

// Example configurations that can be imported and used
export const exampleConfigurations = {
  basicOnboarding: {
    name: 'Basic Onboarding',
    description: 'A simple multi-step onboarding flow with welcome, personal info, preferences, and completion steps.',
    features: ['Form validation', 'Auto-save', 'Analytics tracking', 'Keyboard navigation'],
    complexity: 'Basic',
  },
  patientCreation: {
    name: 'Patient Creation Form',
    description: 'A comprehensive medical form wizard based on the provided HTML reference, featuring conditional logic and complex validation.',
    features: ['Conditional fields', 'Complex validation', 'Medical form patterns', 'Mobile responsive'],
    complexity: 'Advanced',
  },
  reactHookForm: {
    name: 'React Hook Form Integration',
    description: 'A registration wizard that demonstrates how to integrate form-wizard with react-hook-form and Zod validation, similar to the login page pattern.',
    features: ['React Hook Form integration', 'Zod validation', 'Real-time form state', 'Controller components', 'Form error handling'],
    complexity: 'Intermediate',
  },
} as const;
