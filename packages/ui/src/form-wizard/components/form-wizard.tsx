import { useEffect, useCallback, useMemo, createElement } from 'react';
import { clsx } from 'clsx';
import { useWizardState } from '../hooks/use-wizard-state';
import { WizardErrorBoundary } from './wizard-error-boundary';
import { WizardFooter } from './wizard-footer';
import {
  FormWizardProps,
  WizardContext,
  WizardI18n,
  WizardClassNames,
  WizardAnalytics
} from '../types';
import { useStepNavigation } from '../hooks/use-step-navigation';

const defaultI18n: WizardI18n = {
  next: 'Next',
  back: 'Back',
  cancel: 'Cancel',
  finish: 'Finish',
  submit: 'Submit',
  skip: 'Skip',
  loading: 'Loading...',
  validationError: 'Please correct the errors below',
  required: 'This field is required',
  stepProgress: 'Step {current} of {total}',
};

const defaultClassNames: WizardClassNames = {
  container: 'wizard-container',
  header: 'wizard-header',
  content: 'wizard-content',
  footer: 'wizard-footer',
  sidebar: 'wizard-sidebar',
  progressBar: 'wizard-progress',
  step: 'wizard-step',
  stepActive: 'wizard-step--active',
  stepCompleted: 'wizard-step--completed',
  buttons: 'wizard-buttons',
  button: 'wizard-button',
  error: 'wizard-error',
};

export function FormWizard<TData extends Record<string, any> = Record<string, any>>({
  steps,
  initialStepId,
  initialData = {} as Partial<TData>,
  onNext,
  onBack,
  onFinish,
  onCancel,
  onStepChange,
  onError,
  header,
  footer,
  progress,
  allowSkipInvalid = false,
  allowBackOnInvalid = true,
  blockNavigationWhileLoading = true,
  keyboardNavigation = true,
  showCloseButton = false,
  autoSave,
  persistence,
  className,
  style,
  classNames = {},
  i18n = {},
  analytics,
}: FormWizardProps<TData>) {
  const mergedI18n = { ...defaultI18n, ...i18n };
  const mergedClassNames = { ...defaultClassNames, ...classNames };

  // Convert analytics config to analytics implementation if needed
  const wizardAnalytics: WizardAnalytics | undefined = useMemo(() => {
    if (!analytics) return undefined;

    if (typeof analytics === 'object' && 'trackStepView' in analytics) {
      return analytics as unknown as WizardAnalytics;
    }

    // Create default analytics implementation
    return {
      trackStepView: (stepId: string) => console.log('Step view:', stepId),
      trackStepComplete: (stepId: string, timeSpent: number) => console.log('Step complete:', stepId, timeSpent),
      trackValidationError: (stepId: string, errors: any) => console.log('Validation error:', stepId, errors),
      trackNavigation: (from: string, to: string, method: string) => console.log('Navigation:', from, to, method),
    };
  }, [analytics]);

  // Initialize wizard state
  const { state, dispatch, context } = useWizardState(
    steps,
    initialData,
    initialStepId,
    // wizardAnalytics TODO: Add analytics later
  );

  // Navigation logic
  const navigation = useStepNavigation(context, steps, {
    allowSkipInvalid,
    allowBackOnInvalid,
    blockNavigationWhileLoading,
  });

  // Current step configuration
  const currentStep = useMemo(() => {
    return steps.find(step => step.id === state.currentStepId);
  }, [steps, state.currentStepId]);

  // Handle auto-save functionality
  useEffect(() => {
    if (!autoSave?.enabled) return;

    const timeoutId = setTimeout(() => {
      if (autoSave.onSave) {
        autoSave.onSave(state.data);
      } else if (autoSave.storage !== 'custom') {
        const storage = autoSave.storage === 'sessionStorage' ? sessionStorage : localStorage;
        storage.setItem(autoSave.key, JSON.stringify(state.data));
      }
    }, autoSave.debounceMs);

    return () => clearTimeout(timeoutId);
  }, [state.data, autoSave]);

  // Handle data persistence
  useEffect(() => {
    if (!persistence) return;

    const storage = typeof persistence.storage === 'string'
      ? (persistence.storage === 'sessionStorage' ? sessionStorage : localStorage)
      : persistence.storage;

    // Save current data
    const dataToSave = persistence.include
      ? Object.keys(state.data)
          .filter(key => persistence.include!.includes(key))
          .reduce((obj, key) => ({ ...obj, [key]: state.data[key] }), {})
      : persistence.exclude
      ? Object.keys(state.data)
          .filter(key => !persistence.exclude!.includes(key))
          .reduce((obj, key) => ({ ...obj, [key]: state.data[key] }), {})
      : state.data;

    const persistenceData = {
      data: dataToSave,
      timestamp: Date.now(),
      stepId: state.currentStepId,
    };

    storage.setItem(persistence.key, JSON.stringify(persistenceData));
  }, [state.data, state.currentStepId, persistence]);

  // Load persisted data on mount
  useEffect(() => {
    if (!persistence) return;

    try {
      const storage = typeof persistence.storage === 'string'
        ? (persistence.storage === 'sessionStorage' ? sessionStorage : localStorage)
        : persistence.storage;

      const savedData = storage.getItem(persistence.key);
      if (savedData) {
        const parsed = JSON.parse(savedData);

        // Check TTL if specified
        if (persistence.ttl) {
          const age = Date.now() - parsed.timestamp;
          if (age > persistence.ttl) {
            storage.removeItem(persistence.key);
            return;
          }
        }

        // Restore data
        dispatch({ type: 'MERGE_DATA', payload: parsed.data });

        // Optionally restore step
        if (parsed.stepId && !initialStepId) {
          const stepIndex = steps.findIndex(s => s.id === parsed.stepId);
          if (stepIndex !== -1) {
            dispatch({
              type: 'SET_STEP',
              payload: { stepId: parsed.stepId, stepIndex }
            });
          }
        }
      }
    } catch (error) {
      console.error('Failed to load persisted wizard data:', error);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle keyboard navigation
  useEffect(() => {
    if (!keyboardNavigation) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Don't interfere with form inputs
      if (event.target instanceof HTMLInputElement ||
          event.target instanceof HTMLTextAreaElement ||
          event.target instanceof HTMLSelectElement) {
        return;
      }

      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          event.preventDefault();
          navigation.goNext();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          event.preventDefault();
          navigation.goBack();
          break;
        case 'Escape':
          event.preventDefault();
          onCancel?.(state.data);
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [keyboardNavigation, navigation, onCancel, state.data]);

  // Handle step changes
  useEffect(() => {
    onStepChange?.(state.currentStepId, state.currentStepId, state.data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.currentStepId, onStepChange]);

  // Enhanced navigation handlers
  const handleNext = useCallback(async (): Promise<void> => {
    try {
      // Set loading state
      dispatch({ type: 'SET_LOADING', payload: { isLoading: true } });

      // 1. First, run validation for current step
      const currentStep = steps[state.currentStepIndex];
      if (currentStep?.validate) {
        const isValid = await context.validateStep();
        if (!isValid) {
          // Validation failed - stop here
          dispatch({ type: 'SET_LOADING', payload: { isLoading: false } });
          return;
        }
      }

      // 2. Handle last step (finish)
      if (state.currentStepIndex === steps.length - 1) {
        if (onFinish) {
          dispatch({ type: 'SET_LOADING', payload: { isSubmitting: true } });
          await onFinish(state.data, context);
        }
        return;
      }

      // 3. Run step-specific onNextStep hook if provided
      const currentStepConfig = steps[state.currentStepIndex];
      if (currentStepConfig?.onNextStep) {
        const canProceed = await currentStepConfig.onNextStep(context);
        if (!canProceed) {
          return;
        }
      }

      // 4. Run onNext callback if provided
      if (onNext) {
        await onNext(context);
      }

      // 5. Navigate to next step (use context.goNext directly to avoid loading state conflicts)
      await context.goNext();
    } catch (error) {
      const err = error instanceof Error ? error : new Error('Navigation failed');
      if (onError) {
        onError(err, state.currentStepId, context);
      }
      throw error;
    } finally {
      dispatch({
        type: 'SET_LOADING',
        payload: { isLoading: false, isSubmitting: false }
      });
    }
  }, [context, onNext, onFinish, onError, state, steps, dispatch]);

  const handleBack = useCallback(async (): Promise<void> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: { isLoading: true } });

      if (onBack) {
        await onBack(context);
      }

      const success = await navigation.goBack();
      return Promise.resolve();
    } catch (error) {
      const err = error instanceof Error ? error : new Error('Navigation failed');
      if (onError) {
        onError(err, state.currentStepId, context);
      }
      return Promise.resolve();
    } finally {
      dispatch({ type: 'SET_LOADING', payload: { isLoading: false } });
    }
  }, [context, navigation, onBack, onError, state.currentStepId, dispatch]);

  const handleCancel = useCallback(async () => {
    if (onCancel) {
      await onCancel(state.data);
    }
  }, [onCancel, state.data]);

  // Render current step
  const renderCurrentStep = useCallback(() => {
    if (!currentStep) {
      return (
        <div className={mergedClassNames.error}>
          <h3>Step not found</h3>
          <p>The current step could not be found. Please try refreshing the page.</p>
        </div>
      );
    }

    if (state.isInitializing && currentStep.skeleton) {
      return currentStep.skeleton;
    }

    try {
      return currentStep.render(context);
    } catch (error) {
      const err = error instanceof Error ? error : new Error('Step render failed');
      onError?.(err, state.currentStepId, context);

      return (
        <div className={mergedClassNames.error}>
          <h3>Error rendering step</h3>
          <p>This step could not be displayed properly. Please try again.</p>
        </div>
      );
    }
  }, [currentStep, state.isInitializing, state.currentStepId, context, mergedClassNames.error, onError]);

  // Enhanced context with navigation handlers
  const enhancedContext: WizardContext<TData> = useMemo(() => ({
    ...context,
    goNext: async () => { await handleNext(); return true; },
    goBack: async () => { await handleBack(); return true; },
    canGoNext: navigation.canGoNext && !state.isLoading && !state.isSubmitting,
    canGoBack: navigation.canGoBack && !state.isLoading && !state.isSubmitting,
  }), [context, handleNext, handleBack, navigation, state.isLoading, state.isSubmitting]);

  return (
    <WizardErrorBoundary
      onError={onError ? (error, errorInfo) => onError(error, state.currentStepId, context) : undefined}
    >
      <div
        className={clsx(mergedClassNames.container, className)}
        style={style}
        role="region"
        aria-label="Multi-step form wizard"
      >
        {/* Close Button */}
        {showCloseButton && onCancel && (
          <button
            type="button"
            className="wizard-close-button"
            onClick={handleCancel}
            aria-label="Close wizard"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}

        {/* Sidebar Progress for Desktop */}
        <aside className={mergedClassNames.sidebar} role="navigation" aria-label="Step progress">
          <div className="sidebar-progress">
            <div className="progress-steps-container">
              <div className="progress-line" />
              <div
                className="progress-line-active"
                style={{
                  height: steps.length > 1
                    ? `calc((100% - 3.5rem) * ${state.currentStepIndex / (steps.length - 1)})`
                    : '0%'
                }}
              />

              {steps.map((step, index) => {
                const isActive = index === state.currentStepIndex;
                const isCompleted = index < state.currentStepIndex;
                const isClickable = progress !== false &&
                  typeof progress === 'object' &&
                  progress.clickable &&
                  !state.isLoading &&
                  !state.isSubmitting;

                return (
                  <div
                    key={step.id}
                    className={clsx(
                      'progress-step',
                      isActive && 'active',
                      isCompleted && 'completed'
                    )}
                  >
                    <button
                      type="button"
                      className={clsx(
                        'progress-step-dot',
                        isActive && 'active',
                        isCompleted && 'completed',
                        isClickable && 'clickable'
                      )}
                      disabled={!isClickable}
                      onClick={() => {
                        if (isClickable) {
                          enhancedContext.goTo?.(step.id);
                        }
                      }}
                      aria-label={`Step ${index + 1}: ${step.title}${
                        isActive ? ' (current)' : isCompleted ? ' (completed)' : ''
                      }`}
                      tabIndex={isClickable ? 0 : -1}
                    >
                      {isCompleted ? '' : index + 1}
                    </button>
                    <div className="progress-step-info">
                      <div className={clsx(
                        'progress-step-title',
                        isActive && 'active',
                        isCompleted && 'completed'
                      )}>
                        {step.title}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="wizard-main-content">
          {/* Mobile Progress Bar */}
          <div className="mobile-progress">
            <div className="mobile-steps">
              <div className="mobile-progress-line" />
              <div
                className="mobile-progress-line-active"
                style={{
                  width: steps.length > 1
                    ? `calc((100% - 2rem) * ${state.currentStepIndex / (steps.length - 1)})`
                    : '0%'
                }}
              />

              {steps.map((step, index) => {
                const isActive = index === state.currentStepIndex;
                const isCompleted = index < state.currentStepIndex;
                const isClickable = progress !== false &&
                  typeof progress === 'object' &&
                  progress.clickable &&
                  !state.isLoading &&
                  !state.isSubmitting;

                return (
                  <div
                    key={step.id}
                    className={clsx(
                      'mobile-step',
                      isActive && 'active',
                      isCompleted && 'completed'
                    )}
                  >
                    <button
                      type="button"
                      className={clsx(
                        'mobile-step-dot',
                        isActive && 'active',
                        isCompleted && 'completed',
                        isClickable && 'clickable'
                      )}
                      disabled={!isClickable}
                      onClick={() => {
                        if (isClickable) {
                          enhancedContext.goTo?.(step.id);
                        }
                      }}
                      aria-label={`Step ${index + 1}: ${step.title}${
                        isActive ? ' (current)' : isCompleted ? ' (completed)' : ''
                      }`}
                      tabIndex={isClickable ? 0 : -1}
                    >
                      {isCompleted ? '' : index + 1}
                    </button>
                    <span className={clsx(
                      'mobile-step-title',
                      isActive && 'active',
                      isCompleted && 'completed'
                    )}>
                      {step.title.length > 8 ? step.title.substring(0, 6) + '...' : step.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Header with step info and back button */}
          {header !== false && (
            <header className={mergedClassNames.header}>
              {/* Back Button */}
              {state.currentStepIndex > 0 && enhancedContext.canGoBack && (
                <button
                  type="button"
                  className={clsx('wizard-back-button')}
                  onClick={() => enhancedContext.goBack()}
                  disabled={!enhancedContext.canGoBack || state.isLoading || state.isSubmitting}
                  aria-label="Go to previous step"
                >
                  <svg
                    className="back-arrow-icon"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 12L6 8L10 4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Back</span>
                </button>
              )}

              {/* Step Header Content */}
              {typeof header === 'function' ? (
                createElement(header, { context: enhancedContext, steps, className: mergedClassNames.header })
              ) : header ? (
                header
              ) : currentStep && (
                <div className="step-header-content">
                  <h1 className="step-title">{currentStep.title}</h1>
                  {currentStep.description && (
                    <p className="step-description">{currentStep.description}</p>
                  )}
                </div>
              )}
            </header>
          )}

          {/* Main Content */}
          <main className={mergedClassNames.content} role="main">
            <div
              className={mergedClassNames.step}
              data-step-id={state.currentStepId}
              aria-live="polite"
              aria-busy={state.isLoading || state.isInitializing || state.isSubmitting}
            >
              {renderCurrentStep()}
            </div>
          </main>

          {/* Footer */}
          {footer !== false && (
            <footer className={mergedClassNames.footer}>
              {typeof footer === 'function' ? (
                createElement(footer, { context: enhancedContext, className: mergedClassNames.footer })
              ) : footer ? (
                footer
              ) : (
                <WizardFooter
                  context={enhancedContext}
                  currentStep={currentStep}
                  onNext={handleNext}
                  onBack={handleBack}
                  onCancel={handleCancel}
                  onFinish={() => onFinish?.(state.data, enhancedContext)}
                  className={mergedClassNames.footer}
                  i18n={mergedI18n}
                  classNames={mergedClassNames}
                  isFirstStep={state.currentStepIndex === 0}
                  isLastStep={state.currentStepIndex === steps.length - 1}
                />
              )}
            </footer>
          )}
        </div>

        {/* Loading Overlay */}
        {(state.isLoading || state.isSubmitting) && (
          <div
            className="wizard-loading-overlay"
            aria-live="assertive"
            aria-label={state.isSubmitting ? 'Submitting form...' : 'Loading...'}
          >
            <div className="wizard-loading-spinner" />
            <span className="wizard-loading-text">
              {state.isSubmitting ? 'Submitting...' : mergedI18n.loading}
            </span>
          </div>
        )}
      </div>
    </WizardErrorBoundary>
  );
}
