import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // localStorage for web
import { recordingReducer } from './slices/recording';

// Persist config for recording slice
const recordingPersistConfig = {
	key: 'recording',
	storage,
	whitelist: [
		'status',
		'currentRecording',
		'uploadProgress',
		'currentChunkNumber',
		'completedRecording',
		'showWidget',
		'error',
		'isInterrupted',
	], // Only persist these fields
};

// Create persisted recording reducer
export const persistedRecordingReducer = persistReducer(recordingPersistConfig, recordingReducer);
