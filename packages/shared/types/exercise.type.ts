export interface Exercise {
  id: number;
  patient_id: number;
  exercise_name: string;
  sets: number;
  reps: number | string;
  load: string;
  rest: number;
  frequency: number;
  test?: string;
  video_url?: string;
  instruction?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateExerciseRequest {
  exercise_name: string;
  sets: number;
  reps: number | string;
  load: string;
  rest: number;
  frequency: number;
  test?: string;
  video_url?: string;
  instruction?: string;
}

export interface UpdateExerciseRequest {
  id: number;
  exercise_name: string;
  sets: number;
  reps: number | string;
  load: string;
  rest: number;
  frequency: number;
  test?: string;
  video_url?: string;
  instruction?: string;
}

export interface AddProgramExerciseRequest {
  program_data_id?: number;
  patient_id: number;
  unique_test: string;
  patient_test_id?: number;
  test_id?: number;
  exercise: string;
  sets: string;
  reps: string;
  load: string;
  rest: string;
  frequency: string;
  instruction: string;
  video: string;
}

export interface AddProgramExerciseResponse {
  id: number;
  patient_id: number;
  exercise: string;
  sets: string;
  reps: string;
  load: string;
  rest: string;
  frequency: string;
  video: string;
  instruction: string;
  unique_test: string;
  created_at: string;
  updated_at: string;
}

export interface UpdateProgramExerciseRequest {
  id: number;
  patient_id: number;
  exercise: string;
  sets: string;
  reps: string;
  load: string;
  rest: string;
  frequency: string;
  instruction: string;
  video: string;
}

export interface UpdateProgramExerciseResponse {
  data: {
    id: number;
    exercise: string;
    sets: string;
    reps: string;
    load: string;
    rest: string;
    frequency: string;
    video: string;
    instruction: string;
    created_at: string;
    updated_at: string;
  };
}

export interface ExerciseOption {
  id: number;
  patient_id: number;
  patient_test_id: number;
  program_data_id: number;
  test_id: number;
  unique_test: string;
  exercise: string;
  sets: string;
  reps: string;
  load: string;
  rest: string;
  frequency: string;
  instruction: string;
  video: string;
  level: string | null;
  is_added: boolean;
  is_warned: boolean;
  created_at: string;
  updated_at: string;
}

export interface GeneratedExercise {
  id: number;
  exercise: string;
  sets: string;
  reps: string;
  load: string;
  rest: string;
  frequency: string;
  video: string;
  instruction: string;
  created_at: string;
  updated_at: string;
  exercise_name?: string;
}
