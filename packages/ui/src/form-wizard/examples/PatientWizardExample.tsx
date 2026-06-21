'use client';

import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormWizard, StepConfig } from '../index';
import { DatePicker } from '../../date-picker';

// Zod Schemas for validation
const basicInfoSchema = z.object({
  firstName: z
    .string({ message: 'First name is required' })
    .min(1, { message: 'First name is required' })
    .trim(),
  lastName: z
    .string({ message: 'Last name is required' })
    .min(1, { message: 'Last name is required' })
    .trim(),
  dateOfBirth: z
    .string({ message: 'Date of birth is required' })
    .min(1, { message: 'Date of birth is required' })
    .refine((date) => {
      const birthDate = new Date(date);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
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
  sex: z
    .enum(['male', 'female', 'other'], { message: 'Please select a sex' }),
});

const medicalInfoSchema = z.object({
  dominantLimb: z
    .enum(['left', 'right'], { message: 'Please select a dominant limb' }),
  mainExercise: z
    .string({ message: 'Main form of exercise is required' })
    .min(1, { message: 'Please enter the main form of exercise' })
    .trim(),
  bodyPart: z
    .enum([
      'ankle', 'cervical-spine', 'shoulder', 'knee',
      'elbow', 'hip', 'lumbar-spine', 'thoracic-spine'
    ], { message: 'Please select a body part' }),
  diagnosis: z
    .string({ message: 'Please select a diagnosis' })
    .min(1, { message: 'Please select a diagnosis' }),
  injuredLimb: z
    .string({ message: 'Please select the injured limb' })
    .min(1, { message: 'Please select the injured limb' }),
  injuryDate: z
    .string({ message: 'Date of injury is required' })
    .min(1, { message: 'Please select a date' })
    .refine((date) => {
      const injuryDate = new Date(date);
      const today = new Date();
      return injuryDate <= today;
    }, { message: 'Injury date cannot be in the future' }),
  activityLevel: z
    .enum([
      'does-not-meet', 'meets-one', 'meets-both',
      'exceeds-one', 'exceeds-both'
    ], { message: 'Please select an activity level' }),
});

const fullPatientSchema = basicInfoSchema.merge(medicalInfoSchema);

type PatientData = z.infer<typeof fullPatientSchema>;

interface StepFormProps {
  control: any;
  errors: any;
  data: PatientData;
}

const BasicInfoStep = ({ control, errors }: StepFormProps) => (
  <div className="step-content">
    <div className="step-header text-center mb-8">
      <h2 className="text-2xl font-bold text-primary mb-2">Basic Information</h2>
      <p className="text-gray-600">Please provide the patient&apos;s personal details and physical measurements</p>
    </div>

    <div className="form-grid grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
      <div className="form-group">
        <label className="form-label block text-sm font-semibold text-primary mb-2">
          First Name <span className="text-red-500">*</span>
        </label>
        <Controller
          name="firstName"
          control={control}
          render={({ field }) => (
            <input
              {...field}
              type="text"
              className={`form-input w-full px-4 py-3 border-2 rounded-lg text-base transition-all ${
                errors.firstName ? 'border-red-500' : 'border-gray-300 focus:border-primary'
              }`}
              placeholder="Enter first name"
            />
          )}
        />
        {errors.firstName && <div className="error-message text-red-500 text-xs mt-1">{errors.firstName?.message}</div>}
      </div>

      <div className="form-group">
        <label className="form-label block text-sm font-semibold text-primary mb-2">
          Last Name <span className="text-red-500">*</span>
        </label>
        <Controller
          name="lastName"
          control={control}
          render={({ field }) => (
            <input
              {...field}
              type="text"
              className={`form-input w-full px-4 py-3 border-2 rounded-lg text-base transition-all ${
                errors.lastName ? 'border-red-500' : 'border-gray-300 focus:border-primary'
              }`}
              placeholder="Enter last name"
            />
          )}
        />
        {errors.lastName && <div className="error-message text-red-500 text-xs mt-1">{errors.lastName?.message}</div>}
      </div>

      <div className="form-group">
        <Controller
          name="dateOfBirth"
          control={control}
          render={({ field }) => (
            <DatePicker
              label={
                <>
                  Date of Birth <span className="text-red-500">*</span>
                </>
              }
              value={field.value ? new Date(field.value) : null}
              onChange={(date) => {
                field.onChange(date ? date.toISOString().split('T')[0] : '');
              }}
              maxDate={new Date()}
              error={!!errors.dateOfBirth}
              errorMessage={errors.dateOfBirth?.message}
            />
          )}
        />
      </div>

      <div className="form-group">
        <label className="form-label block text-sm font-semibold text-primary mb-2">
          Email Address <span className="text-red-500">*</span>
        </label>
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <input
              {...field}
              type="email"
              className={`form-input w-full px-4 py-3 border-2 rounded-lg text-base transition-all ${
                errors.email ? 'border-red-500' : 'border-gray-300 focus:border-primary'
              }`}
              placeholder="Enter email address"
            />
          )}
        />
        {errors.email && <div className="error-message text-red-500 text-xs mt-1">{errors.email?.message}</div>}
      </div>

      <div className="form-group">
        <label className="form-label block text-sm font-semibold text-primary mb-2">
          Weight (kg) <span className="text-red-500">*</span>
        </label>
        <Controller
          name="weight"
          control={control}
          render={({ field: { onChange, value, ...field } }) => (
            <input
              {...field}
              type="number"
              value={value || ''}
              onChange={(e) => onChange(e.target.value ? parseFloat(e.target.value) : 0)}
              min="1"
              max="1000"
              step="0.1"
              className={`form-input w-full px-4 py-3 border-2 rounded-lg text-base transition-all ${
                errors.weight ? 'border-red-500' : 'border-gray-300 focus:border-primary'
              }`}
              placeholder="Enter weight"
            />
          )}
        />
        {errors.weight && <div className="error-message text-red-500 text-xs mt-1">{errors.weight?.message}</div>}
      </div>

      <div className="form-group">
        <label className="form-label block text-sm font-semibold text-primary mb-2">
          Height (cm) <span className="text-red-500">*</span>
        </label>
        <Controller
          name="height"
          control={control}
          render={({ field: { onChange, value, ...field } }) => (
            <input
              {...field}
              type="number"
              value={value || ''}
              onChange={(e) => onChange(e.target.value ? parseFloat(e.target.value) : 0)}
              min="30"
              max="300"
              step="0.1"
              className={`form-input w-full px-4 py-3 border-2 rounded-lg text-base transition-all ${
                errors.height ? 'border-red-500' : 'border-gray-300 focus:border-primary'
              }`}
              placeholder="Enter height"
            />
          )}
        />
        {errors.height && <div className="error-message text-red-500 text-xs mt-1">{errors.height?.message}</div>}
      </div>

      <div className="form-group col-span-1 md:col-span-2">
        <label className="form-label block text-sm font-semibold text-primary mb-3">
          Sex <span className="text-red-500">*</span>
        </label>
        <Controller
          name="sex"
          control={control}
          render={({ field }) => (
            <div className="radio-group flex flex-col sm:flex-row gap-4">
              {[
                { value: 'male', label: 'Male', icon: '♂' },
                { value: 'female', label: 'Female', icon: '♀' },
                { value: 'other', label: 'Other', icon: '⚧' },
              ].map(({ value, label, icon }) => (
                <label
                  key={value}
                  className={`radio-option flex items-center gap-3 cursor-pointer p-4 border-2 rounded-lg transition-all hover:border-primary hover:bg-secondary-light ${
                    field.value === value ? 'border-primary bg-secondary-light' : 'border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="sex"
                    value={value}
                    checked={field.value === value}
                    onChange={field.onChange}
                    className="radio-input w-4 h-4 text-primary"
                  />
                  <span className="radio-label flex items-center gap-2 font-medium text-primary">
                    <span className="text-xl">{icon}</span>
                    {label}
                  </span>
                </label>
              ))}
            </div>
          )}
        />
        {errors.sex && <div className="error-message text-red-500 text-xs mt-1">{errors.sex?.message}</div>}
      </div>
    </div>
  </div>
);

const MedicalInfoStep = ({ control, errors, data }: StepFormProps) => {
  const bodyPartDiagnoses: Record<string, string[]> = {
    ankle: ['Ankle sprain', 'Achilles tendinopathy', 'Plantar fasciitis'],
    'cervical-spine': ['Facet joint pathology', 'Cervical disc herniation', 'Whiplash'],
    shoulder: ['Rotator cuff tear', 'Shoulder impingement', 'Frozen shoulder'],
    knee: ['ACL injury', 'Meniscus tear', 'Patellofemoral pain'],
    elbow: ['Tennis elbow', 'Golfer\'s elbow', 'Elbow bursitis'],
    hip: ['Hip impingement', 'Hip labral tear', 'Hip bursitis'],
    'lumbar-spine': ['Lumbar disc herniation', 'Lumbar stenosis', 'Lower back strain'],
    'thoracic-spine': ['Thoracic outlet syndrome', 'Thoracic disc herniation', 'Rib dysfunction']
  };

  const injuredLimbOptions: Record<string, string[]> = {
    ankle: ['Left ankle', 'Right ankle', 'Both ankles'],
    'cervical-spine': ['Cervical spine'],
    shoulder: ['Left shoulder', 'Right shoulder', 'Both shoulders'],
    knee: ['Left knee', 'Right knee', 'Both knees'],
    elbow: ['Left elbow', 'Right elbow', 'Both elbows'],
    hip: ['Left hip', 'Right hip', 'Both hips'],
    'lumbar-spine': ['Lumbar spine'],
    'thoracic-spine': ['Thoracic spine']
  };

  // This function will be handled within the Controller component

  return (
    <div className="step-content">
      <div className="step-header text-center mb-8">
        <h2 className="text-2xl font-bold text-primary mb-2">Medical Information</h2>
        <p className="text-gray-600">Please provide the patient&apos;s medical history and condition details</p>
      </div>

      <div className="form-grid grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div className="form-group">
          <label className="form-label block text-sm font-semibold text-primary mb-2">
            Dominant Limb <span className="text-red-500">*</span>
          </label>
          <Controller
            name="dominantLimb"
            control={control}
            render={({ field }) => (
              <select
                {...field}
                className={`form-select w-full px-4 py-3 border-2 rounded-lg text-base transition-all ${
                  errors.dominantLimb ? 'border-red-500' : 'border-gray-300 focus:border-primary'
                }`}
              >
                <option value="">Select dominant limb</option>
                <option value="left">Left</option>
                <option value="right">Right</option>
              </select>
            )}
          />
          {errors.dominantLimb && <div className="error-message text-red-500 text-xs mt-1">{errors.dominantLimb?.message}</div>}
        </div>

        <div className="form-group">
          <label className="form-label block text-sm font-semibold text-primary mb-2">
            Main Form of Exercise <span className="text-red-500">*</span>
          </label>
          <Controller
            name="mainExercise"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="text"
                className={`form-input w-full px-4 py-3 border-2 rounded-lg text-base transition-all ${
                  errors.mainExercise ? 'border-red-500' : 'border-gray-300 focus:border-primary'
                }`}
                placeholder="e.g., Running, Swimming, Weight lifting"
              />
            )}
          />
          {errors.mainExercise && <div className="error-message text-red-500 text-xs mt-1">{errors.mainExercise?.message}</div>}
        </div>

        <div className="form-group">
          <label className="form-label block text-sm font-semibold text-primary mb-2">
            Body Part <span className="text-red-500">*</span>
          </label>
          <Controller
            name="bodyPart"
            control={control}
            render={({ field }) => (
              <select
                {...field}
                className={`form-select w-full px-4 py-3 border-2 rounded-lg text-base transition-all ${
                  errors.bodyPart ? 'border-red-500' : 'border-gray-300 focus:border-primary'
                }`}
              >
                <option value="">Select body part</option>
                <option value="ankle">Ankle</option>
                <option value="cervical-spine">Cervical Spine</option>
                <option value="shoulder">Shoulder</option>
                <option value="knee">Knee</option>
                <option value="elbow">Elbow</option>
                <option value="hip">Hip</option>
                <option value="lumbar-spine">Lumbar Spine</option>
                <option value="thoracic-spine">Thoracic Spine</option>
              </select>
            )}
          />
          {errors.bodyPart && <div className="error-message text-red-500 text-xs mt-1">{errors.bodyPart?.message}</div>}
        </div>

        <div className="form-group">
          <label className="form-label block text-sm font-semibold text-primary mb-2">
            Diagnosis <span className="text-red-500">*</span>
          </label>
          <Controller
            name="diagnosis"
            control={control}
            render={({ field }) => (
              <select
                {...field}
                disabled={!data.bodyPart}
                className={`form-select w-full px-4 py-3 border-2 rounded-lg text-base transition-all ${
                  errors.diagnosis ? 'border-red-500' : 'border-gray-300 focus:border-primary'
                } ${!data.bodyPart ? 'bg-gray-100 cursor-not-allowed' : ''}`}
              >
                <option value="">{data.bodyPart ? 'Select diagnosis' : 'Select body part first'}</option>
                {data.bodyPart && bodyPartDiagnoses[data.bodyPart as keyof typeof bodyPartDiagnoses]?.map((diagnosis) => (
                  <option key={diagnosis} value={diagnosis.toLowerCase().replace(/\s+/g, '-')}>
                    {diagnosis}
                  </option>
                ))}
              </select>
            )}
          />
          {errors.diagnosis && <div className="error-message text-red-500 text-xs mt-1">{errors.diagnosis?.message}</div>}
        </div>

        <div className="form-group">
          <label className="form-label block text-sm font-semibold text-primary mb-2">
            Injured Limb <span className="text-red-500">*</span>
          </label>
          <Controller
            name="injuredLimb"
            control={control}
            render={({ field }) => (
              <select
                {...field}
                disabled={!data.bodyPart}
                className={`form-select w-full px-4 py-3 border-2 rounded-lg text-base transition-all ${
                  errors.injuredLimb ? 'border-red-500' : 'border-gray-300 focus:border-primary'
                } ${!data.bodyPart ? 'bg-gray-100 cursor-not-allowed' : ''}`}
              >
                <option value="">{data.bodyPart ? 'Select injured limb' : 'Select body part first'}</option>
                {data.bodyPart && injuredLimbOptions[data.bodyPart as keyof typeof injuredLimbOptions]?.map((limb) => (
                  <option key={limb} value={limb.toLowerCase().replace(/\s+/g, '-')}>
                    {limb}
                  </option>
                ))}
              </select>
            )}
          />
          {errors.injuredLimb && <div className="error-message text-red-500 text-xs mt-1">{errors.injuredLimb?.message}</div>}
        </div>

        <div className="form-group">
          <label className="form-label block text-sm font-semibold text-primary mb-2">
            Date of Injury or Surgery <span className="text-red-500">*</span>
          </label>
          <Controller
            name="injuryDate"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="date"
                className={`form-input w-full px-4 py-3 border-2 rounded-lg text-base transition-all ${
                  errors.injuryDate ? 'border-red-500' : 'border-gray-300 focus:border-primary'
                }`}
              />
            )}
          />
          {errors.injuryDate && <div className="error-message text-red-500 text-xs mt-1">{errors.injuryDate?.message}</div>}
        </div>

        <div className="form-group col-span-1 md:col-span-2">
          <label className="form-label block text-sm font-semibold text-primary mb-3">
            Activity Level <span className="text-red-500">*</span>
          </label>
          <Controller
            name="activityLevel"
            control={control}
            render={({ field }) => (
              <div className="activity-levels space-y-3">
                {[
                  {
                    value: 'does-not-meet',
                    text: 'Does not meet the cardiovascular or resistance training guidelines as suggested by the NHS'
                  },
                  {
                    value: 'meets-one',
                    text: 'Meets one of the cardiovascular or resistance training guidelines as suggested by the NHS'
                  },
                  {
                    value: 'meets-both',
                    text: 'Meets both the cardiovascular and resistance training guidelines as suggested by the NHS'
                  },
                  {
                    value: 'exceeds-one',
                    text: 'Exceeds one of the cardiovascular or resistance training guidelines as suggested by the NHS & meets the other'
                  },
                  {
                    value: 'exceeds-both',
                    text: 'Exceeds both the cardiovascular and resistance training guidelines as suggested by the NHS'
                  }
                ].map(({ value, text }) => (
                  <label
                    key={value}
                    className={`activity-option flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-primary hover:bg-secondary-light ${
                      field.value === value ? 'border-primary bg-secondary-light' : 'border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="activityLevel"
                      value={value}
                      checked={field.value === value}
                      onChange={field.onChange}
                      className="radio-input w-4 h-4 text-primary mt-1 flex-shrink-0"
                    />
                    <span className="activity-text text-sm leading-relaxed text-gray-800">
                      {text}
                    </span>
                  </label>
                ))}
              </div>
            )}
          />
          {errors.activityLevel && <div className="error-message text-red-500 text-xs mt-1">{errors.activityLevel?.message}</div>}
        </div>
      </div>
    </div>
  );
};

export function PatientWizardExample() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    trigger,
    formState: { errors },
    watch,
  } = useForm<PatientData>({
    resolver: zodResolver(fullPatientSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      dateOfBirth: '2000-04-29',
      email: '',
      weight: 0,
      height: 0,
      sex: undefined,
      dominantLimb: undefined,
      mainExercise: '',
      bodyPart: undefined,
      diagnosis: '',
      injuredLimb: '',
      injuryDate: '',
      activityLevel: undefined,
    },
    mode: 'onChange',
  });

  // Watch all form data for real-time updates
  const watchedData = watch();

  const steps: StepConfig<any, PatientData>[] = [
    {
      id: 'basic-info',
      title: 'Basic Information',
      description: 'Personal details and physical measurements',
      validate: async () => {
        const isValid = await trigger(['firstName', 'lastName', 'dateOfBirth', 'email', 'weight', 'height', 'sex']);
        if (!isValid) {
          const currentErrors: Record<string, string> = {};
          if (errors.firstName?.message) currentErrors.firstName = errors.firstName.message;
          if (errors.lastName?.message) currentErrors.lastName = errors.lastName.message;
          if (errors.dateOfBirth?.message) currentErrors.dateOfBirth = errors.dateOfBirth.message;
          if (errors.email?.message) currentErrors.email = errors.email.message;
          if (errors.weight?.message) currentErrors.weight = errors.weight.message;
          if (errors.height?.message) currentErrors.height = errors.height.message;
          if (errors.sex?.message) currentErrors.sex = errors.sex.message;
          return currentErrors;
        }
        return undefined;
      },
      render: () => (
        <BasicInfoStep control={control} errors={errors} data={watchedData} />
      ),
    },
    {
      id: 'medical-info',
      title: 'Medical Information',
      description: 'Medical history and condition details',
      validate: async () => {
        const isValid = await trigger(['dominantLimb', 'mainExercise', 'bodyPart', 'diagnosis', 'injuredLimb', 'injuryDate', 'activityLevel']);
        if (!isValid) {
          const currentErrors: Record<string, string> = {};
          if (errors.dominantLimb?.message) currentErrors.dominantLimb = errors.dominantLimb.message;
          if (errors.mainExercise?.message) currentErrors.mainExercise = errors.mainExercise.message;
          if (errors.bodyPart?.message) currentErrors.bodyPart = errors.bodyPart.message;
          if (errors.diagnosis?.message) currentErrors.diagnosis = errors.diagnosis.message;
          if (errors.injuredLimb?.message) currentErrors.injuredLimb = errors.injuredLimb.message;
          if (errors.injuryDate?.message) currentErrors.injuryDate = errors.injuryDate.message;
          if (errors.activityLevel?.message) currentErrors.activityLevel = errors.activityLevel.message;
          return currentErrors;
        }
        return undefined;
      },
      render: () => (
        <MedicalInfoStep control={control} errors={errors} data={watchedData} />
      ),
    },
  ];

  const handleFinish = async (data: PatientData) => {
    setIsSubmitting(true);
    try {
      // Validate the entire form one final time
      const isValid = await trigger();
      if (!isValid) {
        throw new Error('Form validation failed');
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Patient created successfully:', data);
      alert('Patient created successfully!');
    } catch (error) {
      console.error('Error creating patient:', error);
      alert('Error creating patient. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
        <FormWizard
          steps={steps}
          initialData={watchedData}
          onFinish={handleFinish}
          onCancel={() => {
            if (confirm('Are you sure you want to cancel? Any unsaved changes will be lost.')) {
              window.history.back();
            }
          }}
          className="wizard-container bg-white rounded-2xl shadow-xl overflow-hidden"
          header={false}
          keyboardNavigation={true}
          autoSave={{
            enabled: true,
            key: 'patient-wizard-progress',
            storage: 'sessionStorage',
            debounceMs: 500,
          }}
        />
  );
}
