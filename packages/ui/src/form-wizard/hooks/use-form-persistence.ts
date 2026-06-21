import { useEffect, useCallback, useRef } from 'react';

export interface FormPersistenceConfig<TData = Record<string, unknown>> {
	/** Unique key for sessionStorage */
	key: string;
	/** Time-to-live in milliseconds (default: 30 minutes) */
	ttl?: number;
	/** Fields to exclude from persistence (e.g., passwords) */
	exclude?: (keyof TData)[];
	/** Storage type (default: sessionStorage) */
	storage?: 'sessionStorage' | 'localStorage';
	/** Debounce save operations in milliseconds (default: 300ms) */
	debounceMs?: number;
}

export interface PersistedFormData<TData, TExtra = Record<string, unknown>> {
	formData: Partial<TData>;
	extra: TExtra;
	timestamp: number;
}

export interface UseFormPersistenceReturn<TData, TExtra = Record<string, unknown>> {
	/** Load persisted data from storage */
	loadPersistedData: () => PersistedFormData<TData, TExtra> | null;
	/** Save data to storage */
	saveData: (formData: TData, extra?: TExtra) => void;
	/** Clear persisted data from storage */
	clearStorage: () => void;
	/** Check if persisted data exists and is valid */
	hasPersistedData: () => boolean;
}

const DEFAULT_TTL = 30 * 60 * 1000; // 30 minutes
const DEFAULT_DEBOUNCE = 300;

/**
 * Hook for persisting form data to session/local storage
 *
 * @example
 * ```tsx
 * const { loadPersistedData, saveData, clearStorage } = useFormPersistence<SignupDTO>({
 *   key: 'signup_form',
 *   exclude: ['password', 'confirm_password'],
 *   ttl: 30 * 60 * 1000, // 30 minutes
 * });
 *
 * // Load on mount
 * useEffect(() => {
 *   const saved = loadPersistedData();
 *   if (saved) {
 *     reset(saved.formData);
 *   }
 * }, []);
 *
 * // Save on changes
 * useEffect(() => {
 *   saveData(formValues, { currentStep, phoneValue });
 * }, [formValues, currentStep, phoneValue]);
 *
 * // Clear on success
 * onSuccess: () => {
 *   clearStorage();
 * }
 * ```
 */
export function useFormPersistence<TData extends Record<string, unknown>, TExtra = Record<string, unknown>>(
	config: FormPersistenceConfig<TData>
): UseFormPersistenceReturn<TData, TExtra> {
	const {
		key,
		ttl = DEFAULT_TTL,
		exclude = [],
		storage: storageType = 'sessionStorage',
		debounceMs = DEFAULT_DEBOUNCE,
	} = config;

	const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

	const getStorage = useCallback((): Storage | null => {
		if (typeof window === 'undefined') return null;
		return storageType === 'localStorage' ? localStorage : sessionStorage;
	}, [storageType]);

	const clearStorage = useCallback(() => {
		try {
			const storage = getStorage();
			if (storage) {
				storage.removeItem(key);
			}
		} catch {
			// Ignore storage errors
		}
	}, [key, getStorage]);

	const loadPersistedData = useCallback((): PersistedFormData<TData, TExtra> | null => {
		try {
			const storage = getStorage();
			if (!storage) return null;

			const savedData = storage.getItem(key);
			if (!savedData) return null;

			const parsed: PersistedFormData<TData, TExtra> = JSON.parse(savedData);

			// Check TTL
			if (Date.now() - parsed.timestamp > ttl) {
				clearStorage();
				return null;
			}

			return parsed;
		} catch {
			// Ignore parse errors
			return null;
		}
	}, [key, ttl, getStorage, clearStorage]);

	const saveData = useCallback(
		(formData: TData, extra: TExtra = {} as TExtra) => {
			// Clear existing debounce timer
			if (debounceTimerRef.current) {
				clearTimeout(debounceTimerRef.current);
			}

			debounceTimerRef.current = setTimeout(() => {
				try {
					const storage = getStorage();
					if (!storage) return;

					// Filter out excluded fields
					const filteredData = Object.entries(formData).reduce(
						(acc, [field, value]) => {
							if (!exclude.includes(field as keyof TData)) {
								acc[field as keyof TData] = value as TData[keyof TData];
							}
							return acc;
						},
						{} as Partial<TData>
					);

					const dataToSave: PersistedFormData<TData, TExtra> = {
						formData: filteredData,
						extra,
						timestamp: Date.now(),
					};

					storage.setItem(key, JSON.stringify(dataToSave));
				} catch {
					// Ignore storage errors (e.g., quota exceeded)
				}
			}, debounceMs);
		},
		[key, exclude, debounceMs, getStorage]
	);

	const hasPersistedData = useCallback((): boolean => {
		const data = loadPersistedData();
		return data !== null && Object.keys(data.formData).length > 0;
	}, [loadPersistedData]);

	// Cleanup debounce timer on unmount
	useEffect(() => {
		return () => {
			if (debounceTimerRef.current) {
				clearTimeout(debounceTimerRef.current);
			}
		};
	}, []);

	return {
		loadPersistedData,
		saveData,
		clearStorage,
		hasPersistedData,
	};
}
