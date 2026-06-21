import { useCallback, useMemo, useRef } from 'react';
import { UseValidationReturn, ValidationErrors, WizardContext, ValidationConfig } from '../types';

export function useValidation<TData = any>(
  context: WizardContext<TData>,
  config: ValidationConfig = {
    validateOnChange: false,
    validateOnBlur: true,
    showErrorsImmediately: false,
    debounceMs: 300,
    stopOnFirstError: false,
  }
): UseValidationReturn {
  const debounceTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
  const lastValidationRef = useRef<Promise<boolean> | undefined>(undefined);

  const errors = useMemo(() => context.errors, [context.errors]);
  const isValid = useMemo(() => Object.keys(context.errors).length === 0, [context.errors]);

  const clearErrors = useCallback(() => {
    // This would need to be implemented via the wizard state
    // For now, we'll call the context's validateStep with no errors
    // In a real implementation, you'd want a clearErrors action in your reducer
  }, []);

  const setErrors = useCallback((newErrors: ValidationErrors) => {
    // This would need to be implemented via the wizard state
    // Similar to clearErrors, you'd dispatch a SET_ERRORS action
  }, []);

  const debouncedValidation = useCallback(async (stepId?: string): Promise<boolean> => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    return new Promise((resolve) => {
      debounceTimeoutRef.current = setTimeout(async () => {
        const result = await context.validateStep();
        resolve(result);
      }, config.debounceMs);
    });
  }, [context, config.debounceMs]);

  const validateStep = useCallback(async (stepId?: string): Promise<boolean> => {
    // Cancel previous validation if still pending
    if (lastValidationRef.current !== undefined) {
      // In a real implementation, you might want to cancel the previous promise
      // For now, we'll just let it complete but ignore the result
    }

    let validationPromise: Promise<boolean>;

    if (config.debounceMs > 0) {
      validationPromise = debouncedValidation(stepId);
    } else {
      validationPromise = context.validateStep();
    }

    lastValidationRef.current = validationPromise;

    try {
      const result = await validationPromise;
      
      // Only use the result if this is still the latest validation
      if (lastValidationRef.current === validationPromise) {
        return result;
      }
      
      return true; // Return true for cancelled validations
    } catch (error) {
      console.error('Validation error:', error);
      return false;
    }
  }, [context, config.debounceMs, debouncedValidation]);

  const validateField = useCallback(async (
    fieldName: string, 
    value: any,
    customValidator?: (value: any, allData: TData) => Promise<string | void> | string | void
  ): Promise<boolean> => {
    try {
      if (customValidator) {
        const error = await customValidator(value, context.data);
        if (error) {
          const fieldErrors = { [fieldName]: error };
          // In a real implementation, you'd merge this with existing errors
          setErrors({ ...context.errors, ...fieldErrors });
          return false;
        }
      }

      // Remove field error if validation passed
      if (context.errors[fieldName]) {
        const { [fieldName]: removed, ...remainingErrors } = context.errors;
        setErrors(remainingErrors);
      }

      return true;
    } catch (error) {
      console.error(`Validation error for field ${fieldName}:`, error);
      setErrors({ ...context.errors, [fieldName]: 'Validation failed' });
      return false;
    }
  }, [context.data, context.errors, setErrors]);

  const validateAllFields = useCallback(async (
    fields: Record<string, any>,
    validators?: Record<string, (value: any, allData: TData) => Promise<string | void> | string | void>
  ): Promise<boolean> => {
    if (config.stopOnFirstError) {
      for (const [fieldName, value] of Object.entries(fields)) {
        const validator = validators?.[fieldName];
        const isValid = await validateField(fieldName, value, validator);
        if (!isValid) {
          return false;
        }
      }
      return true;
    } else {
      const validationPromises = Object.entries(fields).map(([fieldName, value]) => {
        const validator = validators?.[fieldName];
        return validateField(fieldName, value, validator);
      });

      const results = await Promise.all(validationPromises);
      return results.every(result => result);
    }
  }, [config.stopOnFirstError, validateField]);

  const createFieldValidator = useCallback((fieldName: string) => ({
    onChange: config.validateOnChange 
      ? async (value: any) => {
          await validateField(fieldName, value);
        }
      : undefined,
    onBlur: config.validateOnBlur 
      ? async (value: any) => {
          await validateField(fieldName, value);
        }
      : undefined,
    error: errors[fieldName],
    hasError: !!errors[fieldName],
  }), [config.validateOnChange, config.validateOnBlur, errors, validateField]);

  // Cleanup on unmount
  const cleanup = useCallback(() => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }
  }, []);

  return {
    errors,
    isValid,
    validateStep,
    clearErrors,
    setErrors,
  };
}