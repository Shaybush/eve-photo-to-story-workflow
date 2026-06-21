import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

const dev = process.env.NEXT_PUBLIC_DEV_URL || 'http://localhost:8000';
// const dev = process.env.NEXT_PUBLIC_DEV_URL || "http://127.0.0.1:5000";
const prod = process.env.NEXT_PUBLIC_SERVER_URL;

export const NEXT_PUBLIC_SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;
export const prefix = 'BENCHMARK_TWO_STEPS';
export const BACKEND_URL = process.env.NODE_ENV === 'development' ? dev : prod;
export const API_TIMEOUT = 1000 * 60 * 5;
export const PAGE_SIZE = 20;
export const DEFAULT_PAGE = 1;
export const DEBOUND_DELAY = 700;
export const REFRESH_TOKEN_EXPIRED_MESSAGE = 'Refresh token expired. Please log in.';
