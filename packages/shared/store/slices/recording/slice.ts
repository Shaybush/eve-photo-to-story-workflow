import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { type RecordingState, type UploadPart, type CurrentRecording, type CompletedRecording } from './types';
import { type UploadStatusResponse } from '../../../types/recording-session.type';

const initialState: RecordingState = {
	status: 'idle',
	currentRecording: null,
	uploadProgress: 0,
	currentChunkNumber: 0,
	completedRecording: null,
	showWidget: false,
	error: null,
	isInterrupted: false,
};

const recordingSlice = createSlice({
	name: 'recording',
	initialState,
	reducers: {
		// Start a new recording
		startRecording: (
			state,
			action: PayloadAction<{
				patientId: number;
				patientName: string;
				title: string;
				uploadId?: string;
				s3Key?: string;
				recordingUploadId?: number;
			}>
		) => {
			const { patientId, patientName, title, uploadId, s3Key, recordingUploadId } = action.payload;
			state.status = 'recording';
			state.currentRecording = {
				uploadId: uploadId || null,
				s3Key: s3Key || null,
				recordingUploadId: recordingUploadId || null,
				patientId,
				patientName,
				title,
				startedAt: Date.now(),
				duration: 0,
				partsUploaded: [],
			};
			state.uploadProgress = 0;
			state.currentChunkNumber = 0;
			state.completedRecording = null;
			state.error = null;
			state.showWidget = true;
			state.isInterrupted = false;
		},

		// Pause recording
		pauseRecording: (state) => {
			if (state.status === 'recording') {
				state.status = 'paused';
			}
		},

		// Resume recording
		resumeRecording: (state) => {
			if (state.status === 'paused') {
				state.status = 'recording';
				state.isInterrupted = false;
			}
		},

		// Update recording duration
		updateDuration: (state, action: PayloadAction<number>) => {
			if (state.currentRecording) {
				state.currentRecording.duration = action.payload;
			}
		},

		// Set upload info (after initiating multipart upload)
		setUploadInfo: (
			state,
			action: PayloadAction<{
				uploadId: string;
				s3Key: string;
				recordingUploadId: number;
			}>
		) => {
			if (state.currentRecording) {
				state.currentRecording.uploadId = action.payload.uploadId;
				state.currentRecording.s3Key = action.payload.s3Key;
				state.currentRecording.recordingUploadId = action.payload.recordingUploadId;
			}
		},

		// Add an uploaded part
		addUploadedPart: (state, action: PayloadAction<UploadPart>) => {
			if (state.currentRecording) {
				const existingPartIndex = state.currentRecording.partsUploaded.findIndex(
					(part) => part.partNumber === action.payload.partNumber
				);

				if (existingPartIndex >= 0) {
					// Update existing part
					state.currentRecording.partsUploaded[existingPartIndex] = action.payload;
				} else {
					// Add new part
					state.currentRecording.partsUploaded.push(action.payload);
				}
			}
		},

		// Set upload progress
		setUploadProgress: (state, action: PayloadAction<number>) => {
			state.uploadProgress = action.payload;
		},

		// Set current chunk number
		setCurrentChunkNumber: (state, action: PayloadAction<number>) => {
			state.currentChunkNumber = action.payload;
		},

		// Start uploading state
		startUploading: (state) => {
			state.status = 'uploading';
		},

		// Recording completed successfully
		recordingCompleted: (
			state,
			action: PayloadAction<{
				recordingSessionId: number;
				patientId: number;
				patientName: string;
			}>
		) => {
			state.status = 'completed';
			state.completedRecording = action.payload;
			state.uploadProgress = 100;
		},

		// Set error
		setError: (state, action: PayloadAction<string>) => {
			state.status = 'error';
			state.error = action.payload;
		},

		// Clear error
		clearError: (state) => {
			state.error = null;
			if (state.status === 'error') {
				state.status = 'idle';
			}
		},

		// Clear/reset recording state
		clearRecording: (state) => {
			return initialState;
		},

		// Show widget
		showWidget: (state) => {
			state.showWidget = true;
		},

		// Hide widget
		hideWidget: (state) => {
			state.showWidget = false;
		},

		// Mark recording as interrupted by page refresh
		markAsInterrupted: (state) => {
			state.isInterrupted = true;
			// Ensure widget shows for interrupted recordings
			if (state.currentRecording) {
				state.showWidget = true;
			}
		},

		// Clear interrupted flag (when resuming)
		clearInterrupted: (state) => {
			state.isInterrupted = false;
		},

		// Sync parts from S3 (called when resuming after page refresh)
		// This updates partsUploaded with actual S3 data to prevent ETaG mismatches
		syncPartsFromS3: (state, action: PayloadAction<UploadPart[]>) => {
			if (state.currentRecording) {
				state.currentRecording.partsUploaded = action.payload;
				state.currentChunkNumber = action.payload.length;
			}
		},

		// Hydrate from server (restore state after refresh)
		// This merges server state with existing persisted state to preserve duration
		hydrateFromServer: (state, action: PayloadAction<UploadStatusResponse>) => {
			const uploadStatus = action.payload;

			if (uploadStatus.status === 'in_progress') {
				state.status = 'paused'; // Default to paused when restoring

				// Preserve duration from persisted state (redux-persist saves this)
				const existingDuration = state.currentRecording?.duration || 0;
				const existingPatientName = state.currentRecording?.patientName || null;

				state.currentRecording = {
					uploadId: uploadStatus.upload_id,
					s3Key: uploadStatus.s3_key,
					recordingUploadId: uploadStatus.recording_upload_id ?? null,
					patientId: uploadStatus.patient_id,
					patientName: existingPatientName, // Preserve from persisted state
					title: uploadStatus.title,
					startedAt: new Date(uploadStatus.created_at).getTime(),
					duration: existingDuration, // Preserve duration from persisted state
					partsUploaded: uploadStatus.parts_uploaded.map((part) => ({
						partNumber: part.part_number,
						etag: part.etag,
					})),
				};
				state.currentChunkNumber = uploadStatus.parts_uploaded.length;
				const totalParts = uploadStatus.total_parts || uploadStatus.parts_uploaded.length || 1;
				state.uploadProgress = Math.round(
					(uploadStatus.parts_uploaded.length / totalParts) * 100
				);
				state.showWidget = true;
				state.isInterrupted = true; // Mark as interrupted when hydrating from server
			}
		},
	},
});

export const {
	startRecording,
	pauseRecording,
	resumeRecording,
	updateDuration,
	setUploadInfo,
	addUploadedPart,
	setUploadProgress,
	setCurrentChunkNumber,
	startUploading,
	recordingCompleted,
	setError,
	clearError,
	clearRecording,
	showWidget,
	hideWidget,
	markAsInterrupted,
	clearInterrupted,
	syncPartsFromS3,
	hydrateFromServer,
} = recordingSlice.actions;

export const recordingReducer = recordingSlice.reducer;
