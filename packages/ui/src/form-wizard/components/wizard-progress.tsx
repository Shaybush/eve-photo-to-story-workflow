import { useMemo } from 'react';
import { clsx } from 'clsx';
import { WizardContext, StepConfig, ProgressConfig, ProgressProps } from '../types';

interface WizardProgressProps<TData = any> extends ProgressProps<TData> {
  onStepClick?: (stepId: string) => void;
}

export function WizardProgress<TData = any>({ 
  context, 
  steps, 
  config, 
  onStepClick 
}: WizardProgressProps<TData>) {
  const progressPercentage = useMemo(() => {
    if (steps.length <= 1) return 100;
    return ((context.currentStepIndex) / (steps.length - 1)) * 100;
  }, [context.currentStepIndex, steps.length]);

  const renderDotsProgress = () => (
    <div 
      className="wizard-progress-dots"
      role="progressbar"
      aria-label="Form progress"
      aria-valuenow={context.currentStepIndex + 1}
      aria-valuemin={1}
      aria-valuemax={steps.length}
    >
      <div className="progress-dots-container">
        {steps.map((step, index) => {
          const isActive = index === context.currentStepIndex;
          const isCompleted = index < context.currentStepIndex;
          const isClickable = config.clickable && onStepClick;

          return (
            <div
              key={step.id}
              className={clsx(
                'progress-dot-wrapper',
                isActive && 'active',
                isCompleted && 'completed'
              )}
            >
              <button
                type="button"
                className={clsx(
                  'progress-dot',
                  isActive && 'active',
                  isCompleted && 'completed'
                )}
                disabled={!isClickable}
                onClick={() => isClickable && onStepClick(step.id)}
                aria-label={`Step ${index + 1}: ${step.title}${isActive ? ' (current)' : isCompleted ? ' (completed)' : ''}`}
                aria-current={isActive ? 'step' : undefined}
                tabIndex={isClickable ? 0 : -1}
              >
                {isCompleted && config.showCompleted ? (
                  <svg className="dot-check-icon" viewBox="0 0 12 12" fill="none">
                    <path 
                      d="M10 3L4.5 8.5L2 6" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <span className="dot-number">{index + 1}</span>
                )}
              </button>
              {config.showLabels && (
                <span className={clsx(
                  'progress-dot-label',
                  isActive && 'active',
                  isCompleted && 'completed'
                )}>
                  {step.title}
                </span>
              )}
            </div>
          );
        })}
        <div 
          className="progress-dots-line" 
          style={{ width: `${progressPercentage}%` }}
          aria-hidden="true"
        />
      </div>
    </div>
  );

  const renderNumbersProgress = () => (
    <div 
      className="wizard-progress-numbers"
      role="progressbar"
      aria-label="Form progress"
      aria-valuenow={context.currentStepIndex + 1}
      aria-valuemin={1}
      aria-valuemax={steps.length}
    >
      <div className="progress-numbers-container">
        {steps.map((step, index) => {
          const isActive = index === context.currentStepIndex;
          const isCompleted = index < context.currentStepIndex;
          const isClickable = config.clickable && onStepClick;

          return (
            <div
              key={step.id}
              className={clsx(
                'progress-number-wrapper',
                isActive && 'active',
                isCompleted && 'completed'
              )}
            >
              <button
                type="button"
                className={clsx(
                  'progress-number',
                  isActive && 'active',
                  isCompleted && 'completed'
                )}
                disabled={!isClickable}
                onClick={() => isClickable && onStepClick(step.id)}
                aria-label={`Step ${index + 1}: ${step.title}${isActive ? ' (current)' : isCompleted ? ' (completed)' : ''}`}
                aria-current={isActive ? 'step' : undefined}
                tabIndex={isClickable ? 0 : -1}
              >
                {index + 1}
              </button>
              {config.showLabels && (
                <span className={clsx(
                  'progress-number-label',
                  isActive && 'active',
                  isCompleted && 'completed'
                )}>
                  {step.title}
                </span>
              )}
              {index < steps.length - 1 && (
                <div className={clsx(
                  'progress-number-connector',
                  index < context.currentStepIndex && 'completed'
                )} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderBarProgress = () => (
    <div 
      className="wizard-progress-bar"
      role="progressbar"
      aria-label="Form progress"
      aria-valuenow={progressPercentage}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="progress-bar-track">
        <div 
          className="progress-bar-fill" 
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      {config.showLabels && (
        <div className="progress-bar-labels">
          {steps.map((step, index) => (
            <span
              key={step.id}
              className={clsx(
                'progress-bar-label',
                index === context.currentStepIndex && 'active',
                index < context.currentStepIndex && 'completed'
              )}
              style={{ left: `${(index / (steps.length - 1)) * 100}%` }}
            >
              {step.title}
            </span>
          ))}
        </div>
      )}
    </div>
  );

  const renderStepsProgress = () => (
    <div 
      className="wizard-progress-steps"
      role="progressbar"
      aria-label="Form progress"
      aria-valuenow={context.currentStepIndex + 1}
      aria-valuemin={1}
      aria-valuemax={steps.length}
    >
      <div className="progress-steps-container">
        <div className="progress-steps-line-bg" />
        <div 
          className="progress-steps-line-active" 
          style={{ width: `${progressPercentage}%` }}
        />
        {steps.map((step, index) => {
          const isActive = index === context.currentStepIndex;
          const isCompleted = index < context.currentStepIndex;
          const isClickable = config.clickable && onStepClick;

          return (
            <div
              key={step.id}
              className={clsx(
                'progress-step',
                isActive && 'active',
                isCompleted && 'completed'
              )}
              style={{ left: `${(index / (steps.length - 1)) * 100}%` }}
            >
              <button
                type="button"
                className={clsx(
                  'progress-step-dot',
                  isActive && 'active',
                  isCompleted && 'completed'
                )}
                disabled={!isClickable}
                onClick={() => isClickable && onStepClick(step.id)}
                aria-label={`Step ${index + 1}: ${step.title}${isActive ? ' (current)' : isCompleted ? ' (completed)' : ''}`}
                aria-current={isActive ? 'step' : undefined}
                tabIndex={isClickable ? 0 : -1}
              />
              {config.showLabels && (
                <span className={clsx(
                  'progress-step-label',
                  isActive && 'active',
                  isCompleted && 'completed'
                )}>
                  {step.title}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderProgressIndicator = () => {
    switch (config.type) {
      case 'numbers':
        return renderNumbersProgress();
      case 'bar':
        return renderBarProgress();
      case 'steps':
        return renderStepsProgress();
      case 'dots':
      default:
        return renderDotsProgress();
    }
  };

  return (
    <div className={clsx('wizard-progress', `wizard-progress--${config.type}`)}>
      {renderProgressIndicator()}
    </div>
  );
}
