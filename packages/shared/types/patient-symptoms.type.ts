import { z } from "zod";

export const patientSymptomsSchema = z.object({
	activity_date: z.date({message: "Date is required"}),
	activity_one: z.string().min(1, "Activity one is required"),
	activity_two: z.string().min(1, "Activity two is required"),
	activity_three: z.string().min(1, "Activity three is required"),
	activity_one_result: z.number().min(0).max(10, "Activity must be between 0 and 10"),
	activity_two_result: z.number().min(0).max(10, "Activity must be between 0 and 10"),
	activity_three_result: z.number().min(0).max(10, "Activity must be between 0 and 10"),
	pain_frequency: z.number().min(0).max(10, "Pain frequency must be between 0 and 10"),
	pain_intensity: z.number().min(0).max(10, "Pain intensity must be between 0 and 10"),
	pain_duration: z.number().min(0).max(10, "Pain duration must be between 0 and 10"),
	activity_rating: z.number().min(1).max(5, "Activity level must be between 1 and 5"),
});

export type PatientSymptomsDTO = z.infer<typeof patientSymptomsSchema>;


export type PatientSymptom = {
  id?: number;
  activity_date: Date;
  activity_one: string;
	activity_two: string;
	activity_three: string;
	activity_one_result: number;
	activity_two_result: number;
	activity_three_result: number;
  function_average: number;
  pain_frequency: number;
  pain_intensity: number;
  pain_duration: number;
  pain_average: number;
  deltaFunction?: number;
  deltaPain?: number;
	notes?: string
	activity_rating?: number
}

export type PatientSymptomPayload = PatientSymptom & {
	patient_id: number;
	body_part_id: number;
};