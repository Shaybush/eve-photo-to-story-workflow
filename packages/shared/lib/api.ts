import axios, { AxiosInstance, AxiosResponse, AxiosError, InternalAxiosRequestConfig, AxiosRequestConfig } from 'axios';
import { API_TIMEOUT, BACKEND_URL, REFRESH_TOKEN_EXPIRED_MESSAGE } from './utils';
import { User } from '../types/user.type';

// Internal types - no external imports
export interface APIResponse<T = unknown> {
	status: 'success' | 'error';
	message: string;
	data: T;
}

interface ServerResponse<T = unknown> {
	success?: boolean;
	message?: string;
	error?: string;
	data?: T;
}

interface ExtendedAxiosRequestConfig extends InternalAxiosRequestConfig {
	metadata?: {
		readonly startTime: Date;
	};
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
type AlertType = 'success' | 'error';
type ShowAlertFn = (message: string, type: AlertType) => void;

export interface RequestOptions {
	onUploadProgress?: (progressEvent: any) => void;
}

export class ApiClient {
	private readonly client: AxiosInstance;
	private showAlert: ShowAlertFn;
	private last403AlertAtMs: number | null = null;

	constructor(showAlert: ShowAlertFn) {
		this.showAlert = showAlert;
		this.client = this.createAxiosInstance();
		this.setupInterceptors();
	}

	private createAxiosInstance(): AxiosInstance {
		return axios.create({
			baseURL: BACKEND_URL,
			timeout: API_TIMEOUT,
			headers: {
				'Content-Type': 'application/json',
			},
			withCredentials: true,
		});
	}

	private setupInterceptors(): void {
		this.setupRequestInterceptor();
		this.setupResponseInterceptor();
	}

	private setupRequestInterceptor(): void {
		this.client.interceptors.request.use(
			(config: ExtendedAxiosRequestConfig) => {
				this.addRequestMetadata(config);
				return config;
			},
			(error: AxiosError) => Promise.reject(error)
		);
	}

	private setupResponseInterceptor(): void {
		this.client.interceptors.response.use(
			(response: AxiosResponse) => {
				this.handleSuccessResponse(response);
				return response;
			},
			(error: AxiosError) => {
				this.handleErrorResponse(error);
				return Promise.reject(error);
			}
		);
	}

	public setAccessToken(_token: string | null): void {
		console.log('🔑 setAccessToken called but ignored - using HttpOnly cookies');
	}

	private handleSuccessResponse(response: AxiosResponse): void {
		const message = this.extractMessage(response.data) ?? 'Request successful';
	}

	private handleErrorResponse(error: AxiosError): void {
		const errorMessage = this.extractErrorMessage(error);
		const isRefreshTokenError =
			errorMessage === REFRESH_TOKEN_EXPIRED_MESSAGE || errorMessage.toLowerCase().includes('refresh token');
		const isUnauthorized = error.response?.status === 401;
		const method = (error.config?.method ?? '').toString().toUpperCase();

		if (isRefreshTokenError && isUnauthorized) {
			this.showAlert?.(REFRESH_TOKEN_EXPIRED_MESSAGE, 'error');

			// Redirect to login page (client-side navigation)
			if (typeof window !== 'undefined') {
				window.location.replace('/login');
			}
		}

		if (error.response?.status === 401) {
			this.showAlert('Authentication failed. Please login again.', 'error');
			if (typeof window !== 'undefined') window.location.href = '/login';
		}

		if (error.response?.status === 403) {
			// Avoid spamming banners for background/refetch GETs (common on patient side).
			// Still surface access denied for user-initiated actions (POST/PUT/PATCH/DELETE).
			if (method && method !== 'GET') {
				const now = Date.now();
				// Basic throttling so repeated forbidden actions don't spam.
				if (!this.last403AlertAtMs || now - this.last403AlertAtMs > 4000) {
					this.last403AlertAtMs = now;
					this.showAlert('Access denied. Insufficient permissions.', 'error');
				}
			}
		}
	}

	private extractMessage(data: APIResponse): string | null {
		return this.isObjectWithMessage(data) ? (data.message ?? null) : null;
	}

	private extractErrorMessage(error: AxiosError): string {
		if (error.response?.data) {
			const message = this.extractMessage(error.response.data as APIResponse);
			if (message) return message;
		}

		return error.message || 'Unknown error occurred';
	}

	private isObjectWithMessage(value: unknown): value is { message?: string } {
		return typeof value === 'object' && value !== null && 'message' in value;
	}

	private isServerResponse<T>(value: unknown): value is ServerResponse<T> {
		return typeof value === 'object' && value !== null && ('success' in value || 'data' in value || 'message' in value);
	}

	private processServerResponse<T>(serverResponse: unknown): APIResponse<T> {
		if (!this.isServerResponse<T>(serverResponse)) {
			return {
				status: 'error',
				message: 'Unexpected response format from server',
				data: undefined as T,
			};
		}

		if (serverResponse.success === false) {
			return {
				status: 'error',
				message: serverResponse.error ?? serverResponse.message ?? 'Server returned error',
				data: undefined as T,
			};
		}

		return {
			status: 'success',
			message: serverResponse.message ?? 'Request successful',
			data: serverResponse.data ?? (serverResponse as T),
		};
	}

	async request<T = unknown, U = unknown>(
		method: HttpMethod,
		url: string,
		data?: U,
		options?: RequestOptions
	): Promise<APIResponse<T>> {
		try {
			const config: AxiosRequestConfig = {
				method,
				url,
				data,
			};

			// Add upload progress callback if provided
			if (options?.onUploadProgress) {
				config.onUploadProgress = options.onUploadProgress;
			}

			// If data is FormData, we need special handling to ensure proper multipart upload
			if (data instanceof FormData) {
				// IMPORTANT: For FormData uploads, we need to:
				// 1. NOT set Content-Type - the browser will auto-set it with the correct boundary
				// 2. NOT transform the data - FormData should be sent as-is
				//
				// The default axios config has Content-Type: application/json which interferes.
				// We must explicitly set Content-Type to undefined to let the browser set it correctly
				// with the proper multipart boundary.
				config.headers = {
					'Content-Type': undefined,
				};
				// Don't transform FormData - pass it through directly to XMLHttpRequest
				config.transformRequest = [];
			}

			const response = await this.client.request(config);

			return this.processServerResponse<T>(response.data);
		} catch (error) {
			throw error; // Re-throw instead of returning rejected promise
		}
	}

	// Convenience methods for better ergonomics
	async get<T = unknown>(url: string): Promise<APIResponse<T>> {
		return this.request<T>('GET', url);
	}

	async post<T = unknown, U = unknown>(url: string, data?: U, options?: RequestOptions): Promise<APIResponse<T>> {
		return this.request<T, U>('POST', url, data, options);
	}

	async put<T = unknown, U = unknown>(url: string, data?: U): Promise<APIResponse<T>> {
		return this.request<T, U>('PUT', url, data);
	}

	async delete<T = unknown>(url: string): Promise<APIResponse<T>> {
		return this.request<T>('DELETE', url);
	}

	async patch<T = unknown, U = unknown>(url: string, data?: U): Promise<APIResponse<T>> {
		return this.request<T, U>('PATCH', url, data);
	}

	// ############################## HELPER METHODS ##############################
	private addRequestMetadata(config: ExtendedAxiosRequestConfig): void {
		config.metadata = {
			startTime: new Date(),
		};
	}

	public async validateToken(): Promise<{ isValid: boolean; user?: User }> {
		try {
			const response = await this.get<User>('/api/v1/validate-token');

			if (response.status === 'success' && response.data) {
				return { isValid: true, user: response.data };
			} else {
				return { isValid: false };
			}
		} catch (error: any) {
			return { isValid: false };
		}
	}
}
