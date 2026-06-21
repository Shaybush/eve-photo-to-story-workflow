import { z } from 'zod';

// Zod Schemas for Validation

export const createRecordingSessionSchema = z.object({
	patient_id: z
		.number({ message: 'Patient ID is required' })
		.int({ message: 'Patient ID must be an integer' })
		.positive({ message: 'Patient ID must be positive' }),
	notes: z.string().trim().optional(),
	duration_seconds: z
		.number()
		.int({ message: 'Duration must be an integer' })
		.positive({ message: 'Duration must be positive' })
		.optional(),
});

export const createRecordingSessionFromS3Schema = z.object({
	patient_id: z
		.number({ message: 'Patient ID is required' })
		.int({ message: 'Patient ID must be an integer' })
		.positive({ message: 'Patient ID must be positive' }),
	s3_key: z.string({ message: 'S3 key is required' }).min(1, { message: 'S3 key is required' }).trim(),
	notes: z.string().trim().optional(),
	duration_seconds: z
		.number()
		.int({ message: 'Duration must be an integer' })
		.positive({ message: 'Duration must be positive' })
		.optional(),
	file_size_bytes: z
		.number()
		.int({ message: 'File size must be an integer' })
		.positive({ message: 'File size must be positive' })
		.optional(),
});

export const updateRecordingSessionSchema = z.object({
	notes: z.string().trim().optional(),
	status: z
		.enum(['active', 'deleted'], {
			message: 'Status must be one of: active, deleted',
		})
		.optional(),
});

// Type inference from schemas
export type CreateRecordingSessionData = z.infer<typeof createRecordingSessionSchema>;
export type CreateRecordingSessionFromS3Data = z.infer<typeof createRecordingSessionFromS3Schema>;
export type UpdateRecordingSessionData = z.infer<typeof updateRecordingSessionSchema>;

// Recording Session Types
// NOTE: backend `recording_sessions.status` is a session lifecycle state (not transcription status).
export type RecordingSessionStatus = 'recording' | 'processing' | 'active' | 'failed' | 'aborted' | 'deleted' | 'completed';

export type TranscriptionStatus = 'pending' | 'processing' | 'done' | 'failed';

export interface TranscriptionSegment {
	id: number;
	sequence: number;
	start_time: number;
	end_time: number;
	text: string;
	confidence: number;
}

export interface Transcription {
	id: number;
	recording_session_id: number;
	transcript_text: string | null;
	processing_status: TranscriptionStatus;
	language: string;
	confidence_score: number | null;
	error_message: string | null;
	created_at: string;
	updated_at: string;
	segments?: TranscriptionSegment[];
}

export interface RecordingSession {
	id: number;
	patient_id: number;
	practitioner_id: number;
	title: string;
	s3_key: string | null;
	s3_prefix?: string | null;
	chunk_count?: number | null;
	duration_seconds: number | null;
	status: RecordingSessionStatus;
	// Denormalized session-level transcription status (used by status endpoint and list views)
	transcription_status?: TranscriptionStatus;
	created_at: string;
	updated_at: string;
	transcription?: Transcription | null;
	audio_url?: string | null;
	patient?: {
		id: number;
		first_name: string;
		last_name: string;
		email: string;
	};
	practitioner?: {
		id: number;
		first_name: string;
		last_name: string;
		email: string;
	};
}

// Request/Response Types

export interface CreateRecordingSessionRequest {
	patient_id: number;
	notes?: string;
	duration_seconds?: number;
}

export interface CreateRecordingSessionFromS3Request {
	patient_id: number;
	s3_key: string;
	notes?: string;
	duration_seconds?: number;
	file_size_bytes?: number;
}

export interface UpdateRecordingSessionRequest {
	title?: string;
	notes?: string;
	status?: 'active' | 'deleted';
}

export interface PaginationMeta {
	total: number;
	page: number;
	per_page: number;
	total_pages: number;
}

export interface RecordingSessionsListResponse {
	sessions: RecordingSession[];
	meta: PaginationMeta;
}

export interface RecordingSessionsApiResponse {
	recording_sessions: RecordingSession[];
	meta: PaginationMeta;
}

export interface PatientRecordingSessionsApiResponse {
	recording_sessions: RecordingSession[];
	count: number;
	patient_id: number;
}

export interface PresignedUrlResponse {
	upload_url: string;
	s3_key: string;
	expires_in: number;
}

export interface AudioUrlResponse {
	audio_url: string;
	expires_in: number;
}

export interface TranscriptionStatusResponse {
	id: number;
	recording_session_id: number;
	processing_status: TranscriptionStatus;
	language: string;
	confidence_score: number | null;
	transcript_text: string | null;
	error_message: string | null;
	created_at: string;
	updated_at: string;
}

export interface TriggerTranscriptionResponse {
	message: string;
	transcription_job_id: string;
}

// Pagination params
export interface GetRecordingSessionsParams {
	page?: number;
	per_page?: number;
	patient_id?: number;
}

// ============ Multipart Upload Types ============

export interface InitiateMultipartUploadRequest {
	patient_id: number;
	title: string;
	total_parts: number;
	file_size_bytes: number;
}

export interface InitiateMultipartUploadResponse {
	upload_id: string;
	s3_key: string;
	recording_upload_id: number;
	expires_in: number;
}

export type InitiateUploadResponse = Omit<InitiateMultipartUploadResponse, 'expires_in'>;

export interface UploadChunkRequest {
	upload_id: string;
	part_number: number;
	chunk: Blob;
}

export interface UploadChunkWithS3Request extends UploadChunkRequest {
	s3_key: string;
}

export interface UploadChunkResponse {
	part_number: number;
	etag: string;
	upload_id: string;
}

export type UploadChunkSimpleResponse = Omit<UploadChunkResponse, 'upload_id'>;

export interface UploadPart {
	part_number: number;
	etag: string;
}

export interface CompleteMultipartUploadRequest {
	upload_id: string;
	parts: UploadPart[];
}

export interface CompleteMultipartUploadResponse {
	recording_session_id: number;
	s3_key: string;
	message: string;
}

export interface CompleteUploadExtendedRequest extends CompleteMultipartUploadRequest {
	s3_key: string;
	duration_seconds?: number;
	title?: string;
	needs_reencoding?: boolean;
}

export interface CompleteUploadResponse {
	recording_session_id: number;
	status: string;
}

export interface AbortMultipartUploadRequest {
	upload_id: string;
}

export interface AbortMultipartUploadResponse {
	message: string;
}

export interface UploadStatusResponse {
	upload_id: string;
	recording_upload_id?: number;
	s3_key: string;
	patient_id: number;
	title: string;
	status: 'in_progress' | 'done' | 'aborted' | 'failed';
	parts_uploaded: Array<{
		part_number: number;
		etag: string;
	}>;
	// Actual parts from S3 (source of truth for ETags)
	s3_parts: Array<{
		part_number: number;
		etag: string;
		size: number;
	}>;
	total_parts?: number;
	created_at: string;
	updated_at?: string;
	patient?: {
		id: number;
		first_name: string;
		last_name: string;
	};
	recording_session_id?: number;
}

// ============ Phase 6: Simplified Direct Upload Types ============

export interface StartRecordingRequest {
	patient_id: number;
	title: string;
}

export interface StartRecordingResponse {
	session_id: string;
	s3_prefix: string;
}

export interface GetChunkUrlRequest {
	chunk_number: number;
}

export interface GetChunkUrlResponse {
	presigned_url: string;
	s3_key: string;
}

export interface CompleteRecordingRequest {
	total_chunks: number;
	duration_seconds: number;
}

export interface CompleteRecordingMutationParams {
	sessionId: string;
	totalChunks: number;
	durationSeconds: number;
}

export interface CompleteRecordingResponse {
	recording_session_id: number;
	transcription_status: 'pending' | 'processing' | 'done' | 'failed';
}

export interface AbortRecordingResponse {
	status: 'aborted';
}

export interface TranscriptionStatusDetailResponse {
	status: 'pending' | 'processing' | 'done' | 'failed';
	recording_session_id: number;
	transcription_id: number | null;
	confidence_score: number | null;
	error_message: string | null;
	language: string | null;
	processing_status: string;
	transcription?: {
		id: number;
		recording_session_id: number;
		transcript_text: string | null;
		language: string;
		confidence_score: number | null;
		processing_status: string;
		error_message: string | null;
		created_at: string;
		updated_at: string;
		segments?: TranscriptionSegment[];
	};
}

export interface RecordingSessionStatusResponse {
	session_id: number;
	status: 'recording' | 'processing' | 'done' | 'aborted' | 'active' | 'deleted';
	chunks_count: number;
	transcription_status: 'pending' | 'processing' | 'done' | 'failed';
	duration_seconds: number;
	title: string;
}

export type ClinicalReportType = 'soap' | 'patient_summary' | 'onward_referral';

export type SoapNote = {
	S: Record<string, unknown>;
	O: unknown;
	A: Record<string, unknown>;
	P: Record<string, unknown>;
};

export type PatientSummaryLetter = {
	title: 'Patient Summary';
	what_we_discussed: string[];
	key_points: string[];
	your_plan: string[];
	when_to_seek_help: string[];
};

export type OnwardReferralReport = {
	title: 'Onward Referral Report';
	reason_for_referral: string[];
	abnormal_findings: string[];
	positive_tests: string[];
	current_plan: string[];
};

export type RecordingSessionReport<TContent> = {
	id: number;
	report_type: ClinicalReportType;
	soap_hash: string;
	content: TContent;
	created_at: string | null;
};

export type RecordingSessionReportsBundle = {
	soap: RecordingSessionReport<SoapNote> | null;
	patient_summary: RecordingSessionReport<PatientSummaryLetter> | null;
	onward_referral: RecordingSessionReport<OnwardReferralReport> | null;
};

export type GenerateReportsRequest = {
	generate_soap?: boolean;
	types?: ClinicalReportType[];
};
