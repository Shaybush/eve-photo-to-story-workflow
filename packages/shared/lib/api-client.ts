import { ApiClient } from './api';
import { useAlert } from '../context';

let sharedApiClient: ApiClient | null = null;

export const useApiClient = () => {
	const { showAlert } = useAlert();

	if (!sharedApiClient) {
		console.log('Creating new shared ApiClient instance');
		sharedApiClient = new ApiClient(showAlert as any);
	}

	return sharedApiClient;
};
export const getSharedApiClient = (): ApiClient | null => {
	return sharedApiClient;
};
