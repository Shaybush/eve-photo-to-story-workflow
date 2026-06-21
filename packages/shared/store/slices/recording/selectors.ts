import { type State } from '../../index';

// Select the entire recording state
export const recordingStateSelector = (state: State) => state.recording;

// Select recording status
export const recordingStatusSelector = (state: State) => state.recording.status;

// Select current recording
export const currentRecordingSelector = (state: State) => state.recording.currentRecording;

// Select upload progress
export const uploadProgressSelector = (state: State) => state.recording.uploadProgress;

// Select current chunk number
export const currentChunkNumberSelector = (state: State) => state.recording.currentChunkNumber;

// Select completed recording
export const completedRecordingSelector = (state: State) => state.recording.completedRecording;

// Select widget visibility
export const showWidgetSelector = (state: State) => state.recording.showWidget;

// Select error
export const recordingErrorSelector = (state: State) => state.recording.error;

// Select if recording is active (recording or paused)
export const isRecordingActiveSelector = (state: State) => {
	const status = state.recording.status;
	return status === 'recording' || status === 'paused';
};

// Select if upload is in progress
export const isUploadingSelector = (state: State) => state.recording.status === 'uploading';

// Select if recording is completed
export const isRecordingCompletedSelector = (state: State) => state.recording.status === 'completed';

// Select if there's an error
export const hasErrorSelector = (state: State) => state.recording.status === 'error';

// Select upload info
export const uploadInfoSelector = (state: State) => {
	const recording = state.recording.currentRecording;
	if (!recording) return null;
	
	return {
		uploadId: recording.uploadId,
		s3Key: recording.s3Key,
		recordingUploadId: recording.recordingUploadId,
	};
};

// Select parts uploaded
export const partsUploadedSelector = (state: State) => 
	state.recording.currentRecording?.partsUploaded || [];

// Select patient info
export const recordingPatientInfoSelector = (state: State) => {
	const recording = state.recording.currentRecording;
	if (!recording) return null;

	return {
		patientId: recording.patientId,
		patientName: recording.patientName,
	};
};

// Select upload ID
export const uploadIdSelector = (state: State) =>
	state.recording.currentRecording?.uploadId || null;

// Select if recording was interrupted by page refresh
export const isInterruptedSelector = (state: State) => state.recording.isInterrupted;
