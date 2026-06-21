import { ValidationErrors, StepConfig, WizardContext } from '../types';

/**
 * Validation utility functions for the form-wizard
 */

export function isValidEmail(email: string): boolean {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email);
}

export function isValidPhoneNumber(phone: string): boolean {
	const phoneRegex = /^\+?[\d\s\-()+]+$/;
	return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

export function isValidUrl(url: string): boolean {
	try {
		new URL(url);
		return true;
	} catch {
		return false;
	}
}

export function isValidDate(dateString: string): boolean {
	const date = new Date(dateString);
	return !isNaN(date.getTime()) && dateString === date.toISOString().split('T')[0];
}

export function isValidAge(age: number, min = 0, max = 150): boolean {
	return typeof age === 'number' && !isNaN(age) && age >= min && age <= max;
}

export function validateRequired(value: any, fieldName: string): string | void {
	if (
		value === null ||
		value === undefined ||
		value === '' ||
		(Array.isArray(value) && value.length === 0) ||
		(typeof value === 'object' && Object.keys(value).length === 0)
	) {
		return `${fieldName} is required`;
	}
}

export function validateEmail(email: string): string | void {
	if (!email) return 'Email is required';
	if (!isValidEmail(email)) return 'Please enter a valid email address';
}

export function validatePhone(phone: string): string | void {
	if (!phone) return 'Phone number is required';
	if (!isValidPhoneNumber(phone)) return 'Please enter a valid phone number';
}

export function validateUrl(url: string): string | void {
	if (!url) return 'URL is required';
	if (!isValidUrl(url)) return 'Please enter a valid URL';
}

export function validateMinLength(value: string, minLength: number, fieldName: string): string | void {
	if (value && value.length < minLength) {
		return `${fieldName} must be at least ${minLength} characters long`;
	}
}

export function validateMaxLength(value: string, maxLength: number, fieldName: string): string | void {
	if (value && value.length > maxLength) {
		return `${fieldName} must not exceed ${maxLength} characters`;
	}
}

export function validateRange(value: number, min: number, max: number, fieldName: string): string | void {
	if (typeof value !== 'number' || isNaN(value)) {
		return `${fieldName} must be a valid number`;
	}
	if (value < min || value > max) {
		return `${fieldName} must be between ${min} and ${max}`;
	}
}

export function validatePattern(value: string, pattern: RegExp, message: string): string | void {
	if (value && !pattern.test(value)) {
		return message;
	}
}

export function validateConfirmPassword(password: string, confirmPassword: string): string | void {
	if (!confirmPassword) return 'Please confirm your password';
	if (password !== confirmPassword) return 'Passwords do not match';
}

export function validateFileSize(file: File, maxSizeInMB: number): string | void {
	const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
	if (file.size > maxSizeInBytes) {
		return `File size must not exceed ${maxSizeInMB}MB`;
	}
}

export function validateFileType(file: File, allowedTypes: string[]): string | void {
	if (!allowedTypes.includes(file.type)) {
		return `File type must be one of: ${allowedTypes.join(', ')}`;
	}
}

/**
 * Combines multiple validation functions for a single field
 */
export function combineValidators(...validators: Array<() => string | void>): string | void {
	for (const validator of validators) {
		const error = validator();
		if (error) return error;
	}
}

/**
 * Validates an object against a schema
 */
export type ValidationSchema = Record<string, Array<(value: any, data?: any) => string | void>>;

export function validateSchema(data: Record<string, any>, schema: ValidationSchema): ValidationErrors {
	const errors: ValidationErrors = {};

	for (const [fieldName, validators] of Object.entries(schema)) {
		const value = data[fieldName];

		for (const validator of validators) {
			const error = validator(value, data);
			if (error) {
				if (errors[fieldName]) {
					if (Array.isArray(errors[fieldName])) {
						(errors[fieldName] as string[]).push(error);
					} else {
						errors[fieldName] = [errors[fieldName] as string, error];
					}
				} else {
					errors[fieldName] = error;
				}
				break; // Stop on first error for this field
			}
		}
	}

	return errors;
}

/**
 * Async validation helper
 */
export async function validateAsync<T>(
	data: T,
	validator: (data: T) => Promise<ValidationErrors | void>
): Promise<ValidationErrors> {
	try {
		const result = await validator(data);
		return result || {};
	} catch (error) {
		console.error('Async validation error:', error);
		return { general: 'Validation failed due to an error' };
	}
}

/**
 * Debounced validation helper
 */
export function createDebouncedValidator(
	validator: (value: any) => Promise<string | void> | string | void,
	delayMs = 300
): {
	validate: (value: any) => Promise<string | void>;
	cancel: () => void;
} {
	let timeoutId: NodeJS.Timeout;
	let abortController: AbortController | null = null;

	return {
		validate: async (value: any): Promise<string | void> => {
			// Cancel previous validation
			if (timeoutId) clearTimeout(timeoutId);
			if (abortController) abortController.abort();

			return new Promise((resolve) => {
				timeoutId = setTimeout(async () => {
					abortController = new AbortController();

					try {
						const result = await validator(value);
						if (!abortController.signal.aborted) {
							resolve(result);
						}
					} catch (error) {
						if (!abortController.signal.aborted) {
							console.error('Debounced validation error:', error);
							resolve('Validation error occurred');
						}
					}
				}, delayMs);
			});
		},
		cancel: () => {
			if (timeoutId) clearTimeout(timeoutId);
			if (abortController) abortController.abort();
		},
	};
}

/**
 * Step-specific validation helpers
 */
export async function validateStep<TData>(
	step: StepConfig<any, TData>,
	data: TData,
	context: WizardContext<TData>
): Promise<ValidationErrors> {
	if (!step.validate) return {};

	try {
		const result = await step.validate(data, data, context);
		return result || {};
	} catch (error) {
		console.error(`Validation error for step ${step.id}:`, error);
		return { general: 'Step validation failed' };
	}
}

export function hasValidationErrors(errors: ValidationErrors): boolean {
	return (
		Object.keys(errors).length > 0 &&
		Object.values(errors).some((error) => (Array.isArray(error) ? error.length > 0 : Boolean(error)))
	);
}

export function getFirstValidationError(errors: ValidationErrors): string | null {
	for (const error of Object.values(errors)) {
		if (Array.isArray(error) && error.length > 0) {
			return error[0] ?? null;
		} else if (typeof error === 'string' && error) {
			return error;
		}
	}
	return null;
}

export function flattenValidationErrors(errors: ValidationErrors): string[] {
	const flattened: string[] = [];

	for (const error of Object.values(errors)) {
		if (Array.isArray(error)) {
			flattened.push(...error);
		} else if (typeof error === 'string' && error) {
			flattened.push(error);
		}
	}

	return flattened;
}

/**
 * Common validation schemas
 */
export const commonValidationSchemas = {
	email: [(value: string) => validateRequired(value, 'Email'), validateEmail],
	password: [
		(value: string) => validateRequired(value, 'Password'),
		(value: string) => validateMinLength(value, 8, 'Password'),
	],
	name: [
		(value: string) => validateRequired(value, 'Name'),
		(value: string) => validateMinLength(value, 2, 'Name'),
		(value: string) => validateMaxLength(value, 50, 'Name'),
	],
	phone: [(value: string) => validateRequired(value, 'Phone'), validatePhone],
	age: [(value: number) => validateRequired(value, 'Age'), (value: number) => validateRange(value, 0, 150, 'Age')],
};
