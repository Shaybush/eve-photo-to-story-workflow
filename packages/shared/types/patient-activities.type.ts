import { z } from "zod";

export const patientActivitiesSchema = z.object({
	activity_one: z.string().min(1, "Activity one is required"),
	activity_two: z.string().min(1, "Activity two is required"),
	activity_three: z.string().min(1, "Activity three is required"),
});

export type PatientActivitiesDTO = z.infer<typeof patientActivitiesSchema>;


export type PatientActivity = {
	id?: number;
	patient_id?: number;
	activity_one: string;
	activity_two: string;
	activity_three: string;
}