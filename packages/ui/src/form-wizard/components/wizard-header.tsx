import { useMemo, type ComponentType } from 'react';
import { clsx } from 'clsx';
import {
  WizardHeaderProps,
  ProgressConfig,
  WizardI18n,
  WizardClassNames
} from '../types';

interface ExtendedWizardHeaderProps<TData = any> extends WizardHeaderProps<TData> {
  progress?: ProgressConfig | ComponentType<any> | false;
  i18n: WizardI18n;
  classNames: WizardClassNames;
  onStepClick?: (stepId: string) => void;
}

export function WizardHeader<TData = any>({
  context,
  steps,
  className,
  progress = {
    type: 'steps',
    showLabels: true,
    showCompleted: true,
    clickable: false,
    position: 'top'
  },
  i18n,
  classNames,
  onStepClick
}: ExtendedWizardHeaderProps<TData>) {
  const currentStep = useMemo(() => {
    return steps.find(step => step.id === context.stepId);
  }, [steps, context.stepId]);

  // Since progress is now handled in the main form-wizard component,
  // this component only needs to render custom header content if provided
  if (!currentStep) {
    return null;
  }

  return (
    <div className={clsx('wizard-header-content', className)}>
      {/* This component is simplified since progress and back button are handled in form-wizard */}
      {/* Custom header content can be passed as children or through render props */}
    </div>
  );
}
