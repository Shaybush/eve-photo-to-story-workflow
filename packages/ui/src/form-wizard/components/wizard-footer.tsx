import { useMemo } from 'react';
import { clsx } from 'clsx';
import { Button } from '../../button';
import {
  WizardFooterProps,
  StepConfig,
  WizardContext,
  WizardI18n,
  WizardClassNames
} from '../types';

interface ExtendedWizardFooterProps<TData = any> extends WizardFooterProps<TData> {
  currentStep?: StepConfig<any, TData>;
  onNext: () => void | Promise<void>;
  onBack: () => void | Promise<void>;
  onCancel?: () => void | Promise<void>;
  onFinish?: () => void | Promise<void>;
  isLastStep?: boolean;
  i18n: WizardI18n;
  classNames: WizardClassNames;
  isFirstStep?: boolean;
}

export function WizardFooter<TData = any>({
  context,
  currentStep,
  onNext,
  onBack,
  onCancel,
  onFinish,
  isLastStep = false,
  isFirstStep = false,
  className,
  i18n,
  classNames
}: ExtendedWizardFooterProps<TData>) {
  // Determine button states and text from current step config
  const stepButtons = useMemo(() => {
    const defaultButtons = {
      nextText: isLastStep ? i18n.finish : i18n.next,
      backText: i18n.back,
      showNext: true,
      showBack: true,
      showCancel: !!onCancel,
      nextDisabled: false,
      backDisabled: false,
      nextVariant: isLastStep ? 'primary' : 'primary' as const,
      custom: null,
      onNext: undefined,
      onBack: undefined,
    };

    return currentStep?.buttons ? { ...defaultButtons, ...currentStep.buttons } : defaultButtons;
  }, [currentStep, isLastStep, i18n, onCancel]);

  // Loading states
  const isLoading = context.isLoading || context.isSubmitting || context.isInitializing;
  const showLoadingOnNext = context.isSubmitting ||
    (currentStep?.loading?.showDuringValidation && context.isLoading);

  // Navigation handlers
  const handleNext = async () => {
    if (stepButtons.onNext) {
      await stepButtons.onNext();
    } else {
      await onNext();
    }
  };

  const handleBack = async () => {
    if (stepButtons.onBack) {
      await stepButtons.onBack();
    } else {
      await onBack();
    }
  };

  const handleCancel = async () => {
    if (onCancel) {
      await onCancel();
    }
  };

  // Determine if we can show the back button
  const canShowBack = stepButtons.showBack && context.canGoBack && context.currentStepIndex > 0;

  // Get next button icon
  const nextIcon = useMemo(() => {
    if (isLastStep) {
      return (
        <svg className="button-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M13.5 4.5L6 12L2.5 8.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }
    return (
      <svg className="button-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M6 12L10 8L6 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }, [isLastStep]);

  const backIcon = (
    <svg className="button-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M10 12L6 8L10 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  return (
    <footer
      className={clsx('wizard-footer', classNames.footer, className)}
      role="contentinfo"
    >
      <div className="wizard-actions">
        {/* Left side - Back button and step info */}
        <div className="wizard-actions-left">
          {canShowBack && (
            <Button
              variant="secondary"
              size="md"
              onClick={handleBack}
              disabled={stepButtons.backDisabled || !context.canGoBack || isLoading}
              startIcon={backIcon}
              className="wizard-back-button"
              aria-label="Go to previous step"
            >
              {stepButtons.backText}
            </Button>
          )}

          {!canShowBack && !isFirstStep && (
            <div className="step-info">
              <span id="stepInfo" aria-live="polite">
                Step {context.currentStepIndex + 1} of {context.totalSteps}
              </span>
            </div>
          )}

          {stepButtons.showCancel && onCancel && isFirstStep && (
            <Button
              variant="outline"
              size="md"
              onClick={handleCancel}
              disabled={isLoading}
              className="wizard-cancel-button"
            >
              {i18n.cancel}
            </Button>
          )}
        </div>

        {/* Center - Custom buttons if provided */}
        {stepButtons.custom && (
          <div className="wizard-actions-center">
            {stepButtons.custom}
          </div>
        )}

        {/* Right side - Next/Finish and Cancel buttons */}
        <div className="wizard-actions-right">
          {stepButtons.showNext && (
            <Button
              variant={stepButtons.nextVariant}
              size="md"
              onClick={handleNext}
              disabled={
                stepButtons.nextDisabled ||
                isLoading
              }
              loading={showLoadingOnNext}
              endIcon={!showLoadingOnNext ? nextIcon : undefined}
              className={clsx(
                'wizard-next-button',
                isLastStep && 'wizard-finish-button'
              )}
              aria-label={isLastStep ? 'Complete and submit form' : 'Go to next step'}
            >
              {stepButtons.nextText}
            </Button>
          )}
        </div>
      </div>

      {/* Error Display */}
      {/* TODO: if we want to show the errors, we can uncomment this */}
      {/* {!context.isValid && Object.keys(context.errors).length > 0 && (
        <div className="wizard-errors" role="alert" aria-live="assertive">
          <div className="error-icon" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="error-content">
            <h3 className="error-title">{i18n.validationError}</h3>
            <ul className="error-list">
              {Object.entries(context.errors).map(([field, error]) => (
                <li key={field} className="error-item">
                  {Array.isArray(error) ? error.join(', ') : error}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )} */}

    </footer>
  );
}
