import { useState, useCallback, useRef } from 'react';
import { UseAsyncOperationReturn } from '../types';

export function useAsyncOperation(): UseAsyncOperationReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const cancel = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsLoading(false);
  }, []);

  const execute = useCallback(async <T>(
    operation: (signal?: AbortSignal) => Promise<T>
  ): Promise<T> => {
    // Cancel any existing operation
    cancel();
    
    // Create new abort controller
    abortControllerRef.current = new AbortController();
    const { signal } = abortControllerRef.current;
    
    setIsLoading(true);
    setError(null);

    try {
      const result = await operation(signal);
      
      // Check if operation was cancelled
      if (signal.aborted) {
        throw new Error('Operation was cancelled');
      }
      
      return result;
    } catch (err) {
      // Don't set error if operation was cancelled
      if (!signal.aborted) {
        const error = err instanceof Error ? err : new Error('Unknown error occurred');
        setError(error);
        throw error;
      }
      throw err;
    } finally {
      // Only clear loading if this controller is still active
      if (abortControllerRef.current?.signal === signal) {
        setIsLoading(false);
      }
    }
  }, [cancel]);

  return {
    isLoading,
    error,
    execute,
    cancel,
  };
}

export function useAsyncOperationWithRetry(
  maxRetries = 3,
  retryDelay = 1000
): UseAsyncOperationReturn & { retry: () => Promise<void>; retryCount: number } {
  const [retryCount, setRetryCount] = useState(0);
  const lastOperationRef = useRef<(() => Promise<any>) | null>(null);
  const baseAsyncOperation = useAsyncOperation();

  const executeWithRetry = useCallback(async <T>(
    operation: (signal?: AbortSignal) => Promise<T>
  ): Promise<T> => {
    lastOperationRef.current = () => operation();
    setRetryCount(0);

    let lastError: Error | null = null;
    
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        const result = await baseAsyncOperation.execute(operation);
        setRetryCount(attempt);
        return result;
      } catch (error) {
        lastError = error instanceof Error ? error : new Error('Unknown error');
        
        if (attempt < maxRetries && !baseAsyncOperation.error?.message.includes('cancelled')) {
          setRetryCount(attempt + 1);
          await new Promise(resolve => setTimeout(resolve, retryDelay * (attempt + 1)));
          continue;
        }
        break;
      }
    }

    throw lastError;
  }, [baseAsyncOperation, maxRetries, retryDelay]);

  const retry = useCallback(async (): Promise<void> => {
    if (lastOperationRef.current) {
      try {
        await executeWithRetry(lastOperationRef.current);
      } catch (error) {
        // Error is already handled in executeWithRetry
      }
    }
  }, [executeWithRetry]);

  return {
    ...baseAsyncOperation,
    execute: executeWithRetry,
    retry,
    retryCount,
  };
}

export function useCancellablePromise() {
  const abortControllerRef = useRef<AbortController | null>(null);

  const makeCancellable = useCallback(<T>(promise: Promise<T>): {
    promise: Promise<T>;
    cancel: () => void;
  } => {
    // Cancel previous operation
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new abort controller
    abortControllerRef.current = new AbortController();
    const { signal } = abortControllerRef.current;

    const cancellablePromise = new Promise<T>((resolve, reject) => {
      promise
        .then(value => {
          if (!signal.aborted) {
            resolve(value);
          }
        })
        .catch(error => {
          if (!signal.aborted) {
            reject(error);
          }
        });

      signal.addEventListener('abort', () => {
        reject(new Error('Promise was cancelled'));
      });
    });

    return {
      promise: cancellablePromise,
      cancel: () => abortControllerRef.current?.abort(),
    };
  }, []);

  const cancelAll = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  return {
    makeCancellable,
    cancelAll,
  };
}