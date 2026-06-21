'use client';

import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormWizard, StepConfig } from '../index';
import { Input } from '../../input';

const personalInfoSchema = z.object({
  email: z
    .string({ message: 'Email is required' })
    .email({ message: 'Invalid email address' }),
  firstName: z
    .string({ message: 'First name is required' })
    .min(2, { message: 'First name must be at least 2 characters long' }),
  lastName: z
    .string({ message: 'Last name is required' })
    .min(2, { message: 'Last name must be at least 2 characters long' }),
});

const accountInfoSchema = z.object({
  password: z
    .string({ message: 'Password is required' })
    .min(6, { message: 'Password must be at least 6 characters long' }),
  confirmPassword: z
    .string({ message: 'Confirm password is required' })
    .min(6, { message: 'Confirm password must be at least 6 characters long' }),
});

const preferencesSchema = z.object({
  notifications: z.boolean().optional(),
  newsletter: z.boolean().optional(),
  terms: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms and conditions",
  }),
});

const fullSchema = personalInfoSchema.merge(accountInfoSchema).merge(preferencesSchema)
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof fullSchema>;

interface StepFormProps {
  control: any;
  errors: any;
  data: FormData;
}

const PersonalInfoStep = ({ control, errors }: StepFormProps) => (
  <div className="step-content">
    <div className="max-w-md mx-auto space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Personal Information</h2>
        <p className="text-gray-600">Tell us about yourself</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email Address <span className="text-red-500">*</span>
        </label>
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              type="email"
              placeholder="Enter your email"
              error={errors.email?.message}
            />
          )}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            First Name <span className="text-red-500">*</span>
          </label>
          <Controller
            name="firstName"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="First name"
                error={errors.firstName?.message}
              />
            )}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Last Name <span className="text-red-500">*</span>
          </label>
          <Controller
            name="lastName"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Last name"
                error={errors.lastName?.message}
              />
            )}
          />
        </div>
      </div>
    </div>
  </div>
);

const AccountInfoStep = ({ control, errors }: StepFormProps) => (
  <div className="step-content">
    <div className="max-w-md mx-auto space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Account Setup</h2>
        <p className="text-gray-600">Create your secure account</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Password <span className="text-red-500">*</span>
        </label>
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              type="password"
              placeholder="Enter your password"
              error={errors.password?.message}
            />
          )}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Confirm Password <span className="text-red-500">*</span>
        </label>
        <Controller
          name="confirmPassword"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              type="password"
              placeholder="Confirm your password"
              error={errors.confirmPassword?.message}
            />
          )}
        />
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
        <div className="flex">
          <div className="text-blue-600 mr-3">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="text-sm text-blue-700">
            <h4 className="font-medium">Password Requirements:</h4>
            <ul className="mt-1 list-disc list-inside">
              <li>At least 6 characters long</li>
              <li>Must match confirmation password</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const PreferencesStep = ({ control, errors }: StepFormProps) => (
  <div className="step-content">
    <div className="max-w-md mx-auto space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Preferences</h2>
        <p className="text-gray-600">Customize your experience</p>
      </div>

      <div className="space-y-4">
        <Controller
          name="notifications"
          control={control}
          render={({ field }) => (
            <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer">
              <input
                type="checkbox"
                checked={field.value}
                onChange={field.onChange}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <div>
                <div className="text-sm font-medium text-gray-900">Email Notifications</div>
                <div className="text-sm text-gray-500">Receive important updates via email</div>
              </div>
            </label>
          )}
        />

        <Controller
          name="newsletter"
          control={control}
          render={({ field }) => (
            <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer">
              <input
                type="checkbox"
                checked={field.value}
                onChange={field.onChange}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <div>
                <div className="text-sm font-medium text-gray-900">Newsletter</div>
                <div className="text-sm text-gray-500">Monthly updates and industry insights</div>
              </div>
            </label>
          )}
        />
      </div>

      <div className="border-t pt-6">
        <Controller
          name="terms"
          control={control}
          render={({ field }) => (
            <div>
              <label className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  checked={field.value}
                  onChange={field.onChange}
                  className={`mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded ${
                    errors.terms ? 'border-red-500' : ''
                  }`}
                />
                <span className="text-sm text-gray-700">
                  I agree to the{' '}
                  <a href="#" className="text-blue-600 hover:text-blue-800 underline">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-blue-600 hover:text-blue-800 underline">
                    Privacy Policy
                  </a>{' '}
                  <span className="text-red-500">*</span>
                </span>
              </label>
              {errors.terms && (
                <p className="text-red-500 text-sm mt-1">{errors.terms?.message}</p>
              )}
            </div>
          )}
        />
      </div>
    </div>
  </div>
);

const CompletionStep = ({ data }: { data: FormData }) => (
  <div className="step-content text-center">
    <div className="wizard-icon mb-6">
      <svg className="w-16 h-16 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    </div>

    <h2 className="text-2xl font-bold text-gray-900 mb-4">
      Welcome aboard, {data.firstName}! 🎉
    </h2>

    <p className="text-gray-600 mb-6 max-w-md mx-auto">
      Your account has been created successfully. We&apos;ve sent a confirmation email to{' '}
      <strong>{data.email}</strong>.
    </p>

    <div className="bg-gray-50 rounded-lg p-4 max-w-md mx-auto">
      <h3 className="text-sm font-medium text-gray-900 mb-2">Account Summary:</h3>
      <div className="text-sm text-gray-600 space-y-1 text-left">
        <div>📧 Email: {data.email}</div>
        <div>👤 Name: {data.firstName} {data.lastName}</div>
        <div>🔔 Notifications: {data.notifications ? 'Enabled' : 'Disabled'}</div>
        <div>📰 Newsletter: {data.newsletter ? 'Subscribed' : 'Not subscribed'}</div>
      </div>
    </div>
  </div>
);

export function ReactHookFormExample() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    trigger,
    formState: { errors },
    watch,
  } = useForm<FormData>({
    resolver: zodResolver(fullSchema),
    defaultValues: {
      email: '',
      firstName: '',
      lastName: '',
      password: '',
      confirmPassword: '',
      notifications: false,
      newsletter: false,
      terms: false,
    },
    mode: 'onChange',
  });

  // Watch all form data for real-time updates
  const watchedData = watch();

  const steps: StepConfig<any, FormData>[] = [
    {
      id: 'personal-info',
      title: 'Personal Info',
      description: 'Tell us about yourself',
      validate: async () => {
        const isValid = await trigger(['email', 'firstName', 'lastName']);
        if (!isValid) {
          const currentErrors: Record<string, string> = {};
          if (errors.email?.message) currentErrors.email = errors.email.message;
          if (errors.firstName?.message) currentErrors.firstName = errors.firstName.message;
          if (errors.lastName?.message) currentErrors.lastName = errors.lastName.message;
          return currentErrors;
        }
        return undefined;
      },
      render: () => (
        <PersonalInfoStep
          control={control}
          errors={errors}
          data={watchedData}
        />
      ),
    },
    {
      id: 'account-info',
      title: 'Account Setup',
      description: 'Create your secure account',
      validate: async () => {
        const isValid = await trigger(['password', 'confirmPassword']);
        if (!isValid) {
          const currentErrors: Record<string, string> = {};
          if (errors.password?.message) currentErrors.password = errors.password.message;
          if (errors.confirmPassword?.message) currentErrors.confirmPassword = errors.confirmPassword.message;
          return currentErrors;
        }
        return undefined;
      },
      render: () => (
        <AccountInfoStep
          control={control}
          errors={errors}
          data={watchedData}
        />
      ),
    },
    {
      id: 'preferences',
      title: 'Preferences',
      description: 'Customize your experience',
      validate: async () => {
        const isValid = await trigger(['terms']);
        if (!isValid) {
          const currentErrors: Record<string, string> = {};
          if (errors.terms?.message) currentErrors.terms = errors.terms.message;
          return currentErrors;
        }
        return undefined;
      },
      render: () => (
        <PreferencesStep
          control={control}
          errors={errors}
          data={watchedData}
        />
      ),
    },
    {
      id: 'completion',
      title: 'Complete',
      description: 'You\'re all set!',
      render: () => <CompletionStep data={watchedData} />,
      buttons: {
        nextText: 'Create Account',
        showBack: false,
      },
    },
  ];

  const handleFinish = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      // Validate the entire form one final time
      const isValid = await trigger();
      if (!isValid) {
        throw new Error('Form validation failed');
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      console.log('Registration completed:', data);
      alert('Account created successfully!');
    } catch (error) {
      console.error('Error creating account:', error);
      alert('Failed to create account. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Account</h1>
          <p className="text-gray-600">Join thousands of users who trust our platform</p>
        </div>

        <FormWizard
          steps={steps}
          initialData={watchedData}
          onFinish={handleFinish}
          onCancel={() => {
            if (confirm('Are you sure you want to cancel the registration process?')) {
              window.location.href = '/';
            }
          }}
          className="bg-white shadow-lg rounded-lg overflow-hidden"
          progress={{
            type: 'steps',
            showLabels: true,
            showCompleted: true,
            clickable: true,
            position: 'top',
          }}
          keyboardNavigation={true}
          autoSave={{
            enabled: true,
            key: 'registration-progress',
            storage: 'sessionStorage',
            debounceMs: 1000,
          }}
          analytics={{
            enabled: true,
            provider: 'custom',
            trackSteps: true,
            trackValidation: true,
            trackTiming: true,
          }}
        />
      </div>
    </div>
  );
}
