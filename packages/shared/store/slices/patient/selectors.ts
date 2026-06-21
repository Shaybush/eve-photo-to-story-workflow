import { State } from '../..';

const patientDataSelector = (state: State) => state.patient.data;

export { patientDataSelector };
