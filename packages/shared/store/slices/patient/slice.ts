import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { type PatientState } from './types';
import { type Patient } from '../../../types/patient.type';

const initialState: PatientState = {
	data: null,
};

const patientSlice = createSlice({
	name: 'patients',
	initialState,
	reducers: {
		updatePatient: (state, action: PayloadAction<{ patient: Patient | null }>) => {
			const { patient } = action.payload;
			state.data = patient;
		},
		clearPatient: (state) => {
			state.data = null;
		},
	},
});

export const { updatePatient, clearPatient } = patientSlice.actions;
export const patientReducer = patientSlice.reducer;
