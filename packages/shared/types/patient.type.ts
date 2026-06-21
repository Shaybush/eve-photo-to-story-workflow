import { z } from 'zod';

export const patientBasicInfoSchema = z.object({
	first_name: z
		.string({ message: 'First name is required' })
		.min(1, { message: 'First name is required' })
		.trim(),
	last_name: z
		.string({ message: 'Last name is required' })
		.min(1, { message: 'Last name is required' })
		.trim(),
	date_of_birth: z
		.date({ message: 'Date of birth is required' })
		.optional()
		.refine((date) => {
			if (!date) return false; // Make it required
			const today = new Date();
			const age = today.getFullYear() - date.getFullYear();
			return age >= 0 && age <= 150;
		}, { message: 'Please enter a valid date of birth' }),
	email: z
		.string({ message: 'Email is required' })
		.email({ message: 'Please enter a valid email address' }),
	weight: z
		.number({ message: 'Weight is required' })
		.min(1, { message: 'Weight must be at least 1 kg' })
		.max(1000, { message: 'Weight must be less than 1000 kg' }),
	height: z
		.number({ message: 'Height is required' })
		.min(30, { message: 'Height must be at least 30 cm' })
		.max(300, { message: 'Height must be less than 300 cm' }),
	gender: z
		.enum(['Male', 'Female', 'Other'], { message: 'Please select a sex' }),
});

export const patientMedicalInfoSchema = z.object({
  dominent_limb: z
    .enum(['left', 'right'], { message: 'Please select a dominant limb' }),
  sports: z
    .string({ message: 'Main form of exercise is required' })
    .min(1, { message: 'Please enter the main form of exercise' })
    .trim(),
  body_part: z
    .enum([
      'ankle', 'cervical-spine', 'shoulder', 'knee', 
      'elbow', 'hip', 'lumbar-spine', 'thoracic-spine'
    ], { message: 'Please select a body part' }),
  diagnosis: z
    .string({ message: 'Please select a diagnosis' })
    .min(1, { message: 'Please select a diagnosis' }),
  injured_limb: z
    .string({ message: 'Please select the injured limb' })
    .min(1, { message: 'Please select the injured limb' }),
  date_of_injury: z
    .date({ message: 'Date of injury is required' })
    .optional()
    .refine((date) => {
      if (!date) return false; // Make it required
      const today = new Date();
      return date <= today;
    }, { message: 'Injury date cannot be in the future' }),
  activity_level: z
    .enum([
      'does-not-meet', 'meets-one', 'meets-both', 
      'exceeds-one', 'exceeds-both'
    ], { message: 'Please select an activity level' }),
});

export const fullPatientSchema = patientBasicInfoSchema.merge(patientMedicalInfoSchema);

export type PatientData = z.infer<typeof fullPatientSchema>;

export type Patient = {
	id: number
	first_name: string
	last_name: string
	date_of_birth: string
	email: string
	weight: string
	height: string
	gender: 'Male' | 'Female' | 'Other'
	sports: string
	user_id: number
	diagnosis: string
	body_part: string
	body_part_name?: string
	body_part_id?: number
	injured_limb: string
	date_of_injury: string
	activity_level: string
	dominent_limb: string
	injury_id?: number
}