import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string({ message: 'Email is required' })
    .email({ message: 'Invalid email address' }),
  password: z
    .string({ message: 'Password is required' })
    .min(6, { message: 'Password must be at least 6 characters long' })
    .max(100, { message: 'Password must be at most 100 characters long' }),
});

export type LoginDTO = z.infer<typeof loginSchema>;

// Password regex for signup validation
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,32}$/;

// Step 1: Personal Information Schema
export const signupPersonalInfoSchema = z.object({
  email: z
    .string({ message: 'Email is required' })
    .email({ message: 'Invalid email address' }),
  first_name: z
    .string({ message: 'First name is required' })
    .min(2, { message: 'First name must be at least 2 characters long' })
    .max(100, { message: 'First name must be at most 100 characters long' }),
  last_name: z
    .string({ message: 'Last name is required' })
    .min(2, { message: 'Last name must be at least 2 characters long' })
    .max(100, { message: 'Last name must be at most 100 characters long' }),
  phone: z
    .string({ message: 'Phone Number is required' })
    .min(7, { message: 'Phone Number must be at least 7 characters long.' })
    .max(15, { message: 'Phone Number must be at most 15 characters long.' }),
  country_code: z
    .string({ message: 'Country code is required' })
    .min(2, { message: 'Country code must be at least 2 characters long' })
    .max(5, { message: 'Country code must be at most 5 characters long' }),
  password: z
    .string({ message: 'Password is required' })
    .regex(PASSWORD_REGEX, {
      message:
        'Password must be 8–32 characters, include uppercase, lowercase, number, and special character (@$!%?&)',
    }),
  confirm_password: z
    .string({ message: 'Confirm password is required' })
    .min(6, { message: 'Confirm password must be at least 6 characters long' })
    .max(100, { message: 'Confirm password must be at most 100 characters long' }),
});

// Step 2: Business Information Schema
export const signupBusinessInfoSchema = z.object({
  business_name: z
    .string({ message: 'Business name is required' })
    .min(2, { message: 'Business name must be at least 2 characters long' })
    .max(255, { message: 'Business name must be at most 255 characters long' }),
  address: z
    .string({ message: 'Address is required' })
    .min(5, { message: 'Address must be at least 5 characters long' })
    .max(255, { message: 'Address must be at most 255 characters long' }),
  address_two: z
    .string()
    .max(255, { message: 'Address line 2 must be at most 255 characters long' })
    .optional()
    .or(z.literal('')),
  town: z
    .string({ message: 'Town/City is required' })
    .min(2, { message: 'Town/City must be at least 2 characters long' })
    .max(100, { message: 'Town/City must be at most 100 characters long' }),
  county: z
    .string({ message: 'County is required' })
    .min(2, { message: 'County must be at least 2 characters long' })
    .max(100, { message: 'County must be at most 100 characters long' }),
  postcode: z
    .string({ message: 'Postcode is required' })
    .min(4, { message: 'Postcode must be at least 4 characters long' })
    .max(20, { message: 'Postcode must be at most 20 characters long' }),
  country: z
    .string()
    .max(100, { message: 'Country must be at most 100 characters long' })
    .optional(),
  contact_info: z
    .string()
    .max(50, { message: 'Contact info must be at most 50 characters long' })
    .optional()
    .or(z.literal('')),
  website_address: z
    .string()
    .url({ message: 'Please enter a valid URL' })
    .optional()
    .or(z.literal('')),
});

// Combined signup schema with password match validation
export const signupSchema = signupPersonalInfoSchema
  .merge(signupBusinessInfoSchema)
  .superRefine((data, ctx) => {
    if (data.password !== data.confirm_password) {
      ctx.addIssue({
        code: 'custom',
        message: 'Passwords must match',
        path: ['confirm_password'],
      });
    }
  });

export type SignupDTO = z.infer<typeof signupSchema>;
export type SignupPersonalInfoDTO = z.infer<typeof signupPersonalInfoSchema>;
export type SignupBusinessInfoDTO = z.infer<typeof signupBusinessInfoSchema>;

export const verifyEmailSchema = z.object({
  otp: z.string({ message: 'OTP is required' }).min(6).max(6),
});

export type VerifyEmailDTO = z.infer<typeof verifyEmailSchema>;
