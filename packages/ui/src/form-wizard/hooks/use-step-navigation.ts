import { useCallback } from 'react';
import { UseStepNavigationReturn, WizardContext, StepConfig } from '../types';

export function useStepNavigation<TData = any>(
  context: WizardContext<TData>,
  steps: StepConfig<any, TData>[],
  options: {
    allowSkipInvalid?: boolean;
    allowBackOnInvalid?: boolean;
    blockNavigationWhileLoading?: boolean;
  } = {}
): UseStepNavigationReturn {
  const {
    allowSkipInvalid = false,
    allowBackOnInvalid = true,
    blockNavigationWhileLoading = true,
  } = options;

  const canGoNext = useCallback((): boolean => {
    if (blockNavigationWhileLoading && (context.isLoading || context.isSubmitting)) {
      return false;
    }

    if (context.currentStepIndex >= steps.length - 1) {
      return false;
    }

    // If validation errors exist and skipping invalid steps is not allowed
    if (!allowSkipInvalid && !context.isValid) {
      return false;
    }

    const currentStep = steps[context.currentStepIndex];
    if (currentStep?.shouldBlock) {
      // This would need to be evaluated, but we can't make it async in a useMemo
      // So we'll assume it's false for now - this should be handled in the actual navigation
      return true;
    }

    return true;
  }, [
    context.isLoading,
    context.isSubmitting,
    context.currentStepIndex,
    context.isValid,
    steps,
    allowSkipInvalid,
    blockNavigationWhileLoading,
  ]);

  const canGoBack = useCallback((): boolean => {
    if (blockNavigationWhileLoading && (context.isLoading || context.isSubmitting)) {
      return false;
    }

    if (context.currentStepIndex <= 0) {
      return false;
    }

    // If validation errors exist and going back on invalid steps is not allowed
    if (!allowBackOnInvalid && !context.isValid) {
      return false;
    }

    return true;
  }, [
    context.isLoading,
    context.isSubmitting,
    context.currentStepIndex,
    context.isValid,
    allowBackOnInvalid,
    blockNavigationWhileLoading,
  ]);

  const goNext = useCallback(async (): Promise<boolean> => {
    if (!canGoNext()) {
      return false;
    }

    const currentStep = steps[context.currentStepIndex];
    
    // Run step-specific next handler
    if (currentStep?.onNextStep) {
      const canProceed = await currentStep.onNextStep(context);
      if (!canProceed) {
        return false;
      }
    }

    // Validate current step if required
    if (!allowSkipInvalid) {
      const isValid = await context.validateStep();
      if (!isValid) {
        return false;
      }
    }

    return await context.goNext();
  }, [canGoNext, context, steps, allowSkipInvalid]);

  const goBack = useCallback(async (): Promise<boolean> => {
    if (!canGoBack()) {
      return false;
    }

    const currentStep = steps[context.currentStepIndex];
    
    // Run step-specific back handler
    if (currentStep?.onBackStep) {
      const canGoBack = await currentStep.onBackStep(context);
      if (!canGoBack) {
        return false;
      }
    }

    return await context.goBack();
  }, [canGoBack, context, steps]);

  const goTo = useCallback(async (stepId: string): Promise<boolean> => {
    if (blockNavigationWhileLoading && (context.isLoading || context.isSubmitting)) {
      return false;
    }

    const targetStepIndex = steps.findIndex(step => step.id === stepId);
    if (targetStepIndex === -1) {
      return false;
    }

    const targetStep = steps[targetStepIndex];
    
    // Check if target step should be shown
    if (targetStep?.shouldShow) {
      const shouldShow = await targetStep.shouldShow(context.data);
      if (!shouldShow) {
        return false;
      }
    }

    // Check if target step is blocked
    if (targetStep?.shouldBlock) {
      const blockResult = await targetStep.shouldBlock(context.data);
      if (blockResult === true || (typeof blockResult === 'string' && blockResult.length > 0)) {
        return false;
      }
    }

    return await context.goTo(stepId);
  }, [context, steps, blockNavigationWhileLoading]);

  return {
    canGoNext: canGoNext(),
    canGoBack: canGoBack(),
    goNext,
    goBack,
    goTo,
  };
}