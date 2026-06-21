export type RecordingStatus = 'idle' | 'recording' | 'paused' | 'uploading' | 'completed' | 'error';

export interface UploadPart {
	partNumber: number;
	etag: string;
}

export interface CurrentRecording {
	uploadId: string | null;
	s3Key: string | null;
	recordingUploadId: number | null;
	patientId: number | null;
	patientName: string | null;
	title: string;
	startedAt: number | null;
	duration: number;
	partsUploaded: UploadPart[];
}

export interface CompletedRecording {
	recordingSessionId: number;
	patientId: number;
	patientName: string;
}

export interface RecordingState {
	// Recording status
	status: RecordingStatus;

	// Current recording info
	currentRecording: CurrentRecording | null;

	// Upload progress
	uploadProgress: number;
	currentChunkNumber: number;

	// Completed recording (for showing link)
	completedRecording: CompletedRecording | null;

	// Widget visibility
	showWidget: boolean;

	// Error state
	error: string | null;

	// Flag indicating recording was interrupted by page refresh
	isInterrupted: boolean;
}
