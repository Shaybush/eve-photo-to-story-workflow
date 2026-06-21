import { useCallback, useReducer, useRef, useMemo } from 'react';
import { 
  WizardState, 
  WizardAction, 
  WizardContext, 
  UseWizardStateReturn, 
  StepConfig, 
  StepId,
  WizardAnalytics,
  ValidationErrors 
} from '../types';

function wizardReducer<TData>(
  state: WizardState<TData>, 
  action: WizardAction<TData>
): WizardState<TData> {
  switch (action.type) {
    case 'SET_STEP':
      return {
        ...state,
        currentStepId: action.payload.stepId,
        currentStepIndex: action.payload.stepIndex,
        visitedSteps: new Set([...state.visitedSteps, action.payload.stepId]),
        stepStartTime: Date.now(),
      };
    
    case 'SET_DATA':
      return {
        ...state,
        data: typeof action.payload === 'function' 
          ? { ...state.data, ...action.payload(state.data) }
          : { ...state.data, ...action.payload },
      };
    
    case 'MERGE_DATA':
      return {
        ...state,
        data: { ...state.data, ...action.payload },
      };
    
    case 'SET_ERRORS':
      return {
        ...state,
        errors: action.payload,
      };
    
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload.isLoading ?? state.isLoading,
        isInitializing: action.payload.isInitializing ?? state.isInitializing,
        isSubmitting: action.payload.isSubmitting ?? state.isSubmitting,
      };
    
    case 'RESET':
      return {
        ...action.payload.initialState,
        data: { ...action.payload.initialState.data, ...action.payload.preserveData },
      };
    
    default:
      return state;
  }
}

export function useWizardState<TData extends Record<string, any> = Record<string, any>>(
  steps: StepConfig<any, TData>[],
  initialData: Partial<TData> = {} as Partial<TData>,
  initialStepId?: StepId,
  analytics?: WizardAnalytics
): UseWizardStateReturn<TData> {
  const abortControllerRef = useRef<AbortController | null>(null);
  const stepStartTimeRef = useRef(Date.now());

  const initialState: WizardState<TData> = useMemo(() => ({
    currentStepId: initialStepId || steps[0]?.id || '',
    currentStepIndex: initialStepId ? steps.findIndex(s => s.id === initialStepId) : 0,
    data: initialData as TData,
    errors: {},
    isLoading: false,
    isInitializing: false,
    isSubmitting: false,
    visitedSteps: new Set([initialStepId || steps[0]?.id].filter((id): id is string => id !== undefined)),
    stepStartTime: Date.now(),
  }), [steps, initialData, initialStepId]);

  const [state, dispatch] = useReducer(wizardReducer<TData>, initialState);

  // Ensure we have a valid abort controller
  if (!abortControllerRef.current || abortControllerRef.current.signal.aborted) {
    abortControllerRef.current = new AbortController();
  }

  const setData = useCallback(<K extends keyof TData>(
    patch: Partial<TData> | ((prev: TData) => Partial<TData>)
  ) => {
    dispatch({ type: 'SET_DATA', payload: patch });
  }, []);

  const resetData = useCallback(() => {
    dispatch({ 
      type: 'RESET', 
      payload: { 
        initialState, 
        preserveData: {} 
      } 
    });
  }, [initialState]);

  const goTo = useCallback(async (stepId: StepId): Promise<boolean> => {
    if (abortControllerRef.current?.signal.aborted) {
      abortControllerRef.current = new AbortController();
    }

    const stepIndex = steps.findIndex(step => step.id === stepId);
    if (stepIndex === -1) return false;

    const currentStep = steps[state.currentStepIndex];
    const targetStep = steps[stepIndex];

    try {
      // Check if current step allows exit
      if (currentStep?.onExit) {
        const canExit = await currentStep.onExit(context);
        if (!canExit) return false;
      }

      // Check if target step should be shown
      if (targetStep?.shouldShow) {
        const shouldShow = await targetStep.shouldShow(state.data);
        if (!shouldShow) return false;
      }

      // Track analytics for navigation
      if (analytics && state.currentStepId !== stepId) {
        const timeSpent = Date.now() - state.stepStartTime;
        analytics.trackStepComplete(state.currentStepId, timeSpent);
        analytics.trackNavigation(state.currentStepId, stepId, 'goto');
        analytics.trackStepView(stepId);
      }

      dispatch({ 
        type: 'SET_STEP', 
        payload: { stepId, stepIndex } 
      });

      // Initialize target step
      if (targetStep?.onInit) {
        dispatch({ type: 'SET_LOADING', payload: { isInitializing: true } });
        try {
          await targetStep.onInit(context);
        } finally {
          dispatch({ type: 'SET_LOADING', payload: { isInitializing: false } });
        }
      }

      // Enter target step
      if (targetStep?.onEnter) {
        await targetStep.onEnter(context);
      }

      return true;
    } catch (error) {
      console.error('Error navigating to step:', error);
      return false;
    }
  }, [steps, state, analytics, context]);

  const goNext = useCallback(async (): Promise<boolean> => {
    const nextIndex = state.currentStepIndex + 1;
    if (nextIndex >= steps.length) return false;

    const nextStep = steps[nextIndex];
    if (!nextStep) return false;

    const success = await goTo(nextStep.id);

    if (success && analytics) {
      analytics.trackNavigation(state.currentStepId, nextStep.id, 'next');
    }

    return success;
  }, [state.currentStepIndex, steps, goTo, analytics, state.currentStepId]);

  const goBack = useCallback(async (): Promise<boolean> => {
    const prevIndex = state.currentStepIndex - 1;
    if (prevIndex < 0) return false;

    const prevStep = steps[prevIndex];
    if (!prevStep) return false;

    const success = await goTo(prevStep.id);

    if (success && analytics) {
      analytics.trackNavigation(state.currentStepId, prevStep.id, 'back');
    }

    return success;
  }, [state.currentStepIndex, steps, goTo, analytics, state.currentStepId]);

  const validateStep = useCallback(async (stepId?: StepId): Promise<boolean> => {
    const targetStepId = stepId || state.currentStepId;
    const step = steps.find(s => s.id === targetStepId);
    
    if (!step?.validate) return true;

    try {
      dispatch({ type: 'SET_LOADING', payload: { isLoading: true } });
      
      const result = await step.validate(
        state.data,
        state.data,
        context
      );

      if (result && Object.keys(result).length > 0) {
        dispatch({ type: 'SET_ERRORS', payload: result });
        
        if (analytics) {
          analytics.trackValidationError(targetStepId, result);
        }
        
        return false;
      } else {
        dispatch({ type: 'SET_ERRORS', payload: {} });
        return true;
      }
    } catch (error) {
      console.error('Validation error:', error);
      const errorResult = { general: 'Validation failed' };
      dispatch({ type: 'SET_ERRORS', payload: errorResult });
      
      if (analytics) {
        analytics.trackValidationError(targetStepId, errorResult);
      }
      
      return false;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: { isLoading: false } });
    }
  }, [state.currentStepId, state.data, steps, analytics, context]);

  const canGoNext = useMemo(() => {
    return state.currentStepIndex < steps.length - 1 && 
           !state.isLoading && 
           !state.isSubmitting;
  }, [state.currentStepIndex, steps.length, state.isLoading, state.isSubmitting]);

  const canGoBack = useMemo(() => {
    return state.currentStepIndex > 0 && 
           !state.isLoading && 
           !state.isSubmitting;
  }, [state.currentStepIndex, state.isLoading, state.isSubmitting]);

  const isValid = useMemo(() => {
    return Object.keys(state.errors).length === 0;
  }, [state.errors]);

  const context: WizardContext<TData> = useMemo(() => ({
    data: state.data,
    stepId: state.currentStepId,
    currentStepIndex: state.currentStepIndex,
    totalSteps: steps.length,
    goTo,
    goNext,
    goBack,
    canGoNext,
    canGoBack,
    setData,
    resetData,
    errors: state.errors,
    isValid,
    validateStep,
    isLoading: state.isLoading,
    isInitializing: state.isInitializing,
    isSubmitting: state.isSubmitting,
    cancelToken: abortControllerRef.current?.signal || new AbortController().signal,
    analytics: analytics || {
      trackStepView: () => {},
      trackStepComplete: () => {},
      trackValidationError: () => {},
      trackNavigation: () => {},
    },
  }), [
    state,
    steps.length,
    goTo,
    goNext,
    goBack,
    canGoNext,
    canGoBack,
    setData,
    resetData,
    isValid,
    validateStep,
    analytics,
  ]);

  return {
    state,
    dispatch,
    context,
  };
}