import React, { useState } from 'react';
import { FormWizard, StepConfig, validateEmail, validateRequired } from '../index';

interface OnboardingData {
	email: string;
	firstName: string;
	lastName: string;
	company?: string;
	role?: string;
	preferences: string[];
	newsletter: boolean;
}

const WelcomeStep = ({ setData, data }: { setData: any; data: OnboardingData }) => (
	<div className="step-content">
		<div className="text-center mb-8">
			<div className="wizard-icon mb-4">
				<svg className="w-16 h-16 mx-auto text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
				</svg>
			</div>
			<h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Our Platform!</h2>
			<p className="text-gray-600">Let&apos;s get you set up with an account. This will only take a few minutes.</p>
		</div>

		<div className="flex justify-center">
			<div className="grid grid-cols-3 gap-4 text-center max-w-md">
				<div className="p-4">
					<div className="text-2xl mb-2">👤</div>
					<p className="text-sm text-gray-600">Personal Info</p>
				</div>
				<div className="p-4">
					<div className="text-2xl mb-2">⚙️</div>
					<p className="text-sm text-gray-600">Preferences</p>
				</div>
				<div className="p-4">
					<div className="text-2xl mb-2">✅</div>
					<p className="text-sm text-gray-600">All Set</p>
				</div>
			</div>
		</div>
	</div>
);

const PersonalInfoStep = ({ setData, data, errors }: { setData: any; data: OnboardingData; errors: any }) => (
	<div className="step-content">
		<div className="max-w-md mx-auto space-y-6">
			<div>
				<label className="block text-sm font-medium text-gray-700 mb-2">
					Email Address <span className="text-red-500">*</span>
				</label>
				<input
					type="email"
					value={data.email || ''}
					onChange={(e) => setData({ email: e.target.value })}
					className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
						errors.email ? 'border-red-500' : 'border-gray-300'
					}`}
					placeholder="Enter your email"
				/>
				{errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
			</div>

			<div className="grid grid-cols-2 gap-4">
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						First Name <span className="text-red-500">*</span>
					</label>
					<input
						type="text"
						value={data.firstName || ''}
						onChange={(e) => setData({ firstName: e.target.value })}
						className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
							errors.firstName ? 'border-red-500' : 'border-gray-300'
						}`}
						placeholder="First name"
					/>
					{errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
				</div>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Last Name <span className="text-red-500">*</span>
					</label>
					<input
						type="text"
						value={data.lastName || ''}
						onChange={(e) => setData({ lastName: e.target.value })}
						className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
							errors.lastName ? 'border-red-500' : 'border-gray-300'
						}`}
						placeholder="Last name"
					/>
					{errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
				</div>
			</div>

			<div>
				<label className="block text-sm font-medium text-gray-700 mb-2">Company (Optional)</label>
				<input
					type="text"
					value={data.company || ''}
					onChange={(e) => setData({ company: e.target.value })}
					className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
					placeholder="Company name"
				/>
			</div>

			<div>
				<label className="block text-sm font-medium text-gray-700 mb-2">Role (Optional)</label>
				<select
					value={data.role || ''}
					onChange={(e) => setData({ role: e.target.value })}
					className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
				>
					<option value="">Select your role</option>
					<option value="developer">Developer</option>
					<option value="designer">Designer</option>
					<option value="manager">Manager</option>
					<option value="analyst">Analyst</option>
					<option value="other">Other</option>
				</select>
			</div>
		</div>
	</div>
);

const PreferencesStep = ({ setData, data }: { setData: any; data: OnboardingData }) => {
	const handlePreferenceChange = (preference: string, checked: boolean) => {
		const currentPreferences = data.preferences || [];
		if (checked) {
			setData({ preferences: [...currentPreferences, preference] });
		} else {
			setData({ preferences: currentPreferences.filter((p) => p !== preference) });
		}
	};

	return (
		<div className="step-content">
			<div className="max-w-md mx-auto space-y-6">
				<div>
					<h3 className="text-lg font-medium text-gray-900 mb-4">What are you interested in?</h3>
					<div className="space-y-3">
						{[
							{ id: 'updates', label: 'Product Updates', description: 'Get notified about new features' },
							{ id: 'tips', label: 'Tips & Tricks', description: 'Weekly tips to maximize your productivity' },
							{ id: 'community', label: 'Community Events', description: 'Invitations to webinars and meetups' },
							{ id: 'newsletter', label: 'Monthly Newsletter', description: 'Company news and industry insights' },
						].map(({ id, label, description }) => (
							<label
								key={id}
								className="flex items-start space-x-3 p-3 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer"
							>
								<input
									type="checkbox"
									checked={data.preferences?.includes(id) || false}
									onChange={(e) => handlePreferenceChange(id, e.target.checked)}
									className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
								/>
								<div>
									<div className="text-sm font-medium text-gray-900">{label}</div>
									<div className="text-sm text-gray-500">{description}</div>
								</div>
							</label>
						))}
					</div>
				</div>

				<div className="border-t pt-6">
					<label className="flex items-center space-x-3">
						<input
							type="checkbox"
							checked={data.newsletter || false}
							onChange={(e) => setData({ newsletter: e.target.checked })}
							className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
						/>
						<span className="text-sm text-gray-700">I agree to receive marketing communications via email</span>
					</label>
				</div>
			</div>
		</div>
	);
};

const CompletionStep = ({ data }: { data: OnboardingData }) => (
	<div className="step-content text-center">
		<div className="wizard-icon mb-6">
			<svg className="w-16 h-16 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
			</svg>
		</div>

		<h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome aboard, {data.firstName}! 🎉</h2>

		<p className="text-gray-600 mb-6 max-w-md mx-auto">
			Your account has been created successfully. We&apos;ve sent a confirmation email to <strong>{data.email}</strong>.
		</p>

		<div className="bg-gray-50 rounded-lg p-4 max-w-md mx-auto mb-6">
			<h3 className="text-sm font-medium text-gray-900 mb-2">What&apos;s next?</h3>
			<ul className="text-sm text-gray-600 space-y-1">
				<li>✓ Check your email for verification</li>
				<li>✓ Complete your profile</li>
				<li>✓ Explore our features</li>
				<li>✓ Join our community</li>
			</ul>
		</div>
	</div>
);

export function BasicOnboardingExample() {
	const [isSubmitting, setIsSubmitting] = useState(false);

	const steps: StepConfig<any, OnboardingData>[] = [
		{
			id: 'welcome',
			title: 'Welcome',
			description: 'Get started with our platform',
			render: ({ data, setData }) => <WelcomeStep data={data} setData={setData} />,
			buttons: {
				nextText: 'Get Started',
				showBack: false,
			},
		},
		{
			id: 'personal-info',
			title: 'Personal Info',
			description: 'Tell us about yourself',
			validate: async (data) => {
				const errors: Record<string, string> = {};

				const emailError = validateEmail(data.email);
				if (emailError) errors.email = emailError;

				const firstNameError = validateRequired(data.firstName, 'First name');
				if (firstNameError) errors.firstName = firstNameError;

				const lastNameError = validateRequired(data.lastName, 'Last name');
				if (lastNameError) errors.lastName = lastNameError;

				return Object.keys(errors).length > 0 ? errors : undefined;
			},
			render: ({ data, setData, errors }) => <PersonalInfoStep data={data} setData={setData} errors={errors} />,
		},
		{
			id: 'preferences',
			title: 'Preferences',
			description: 'Customize your experience',
			render: ({ data, setData }) => <PreferencesStep data={data} setData={setData} />,
		},
		{
			id: 'completion',
			title: 'Complete',
			description: "You're all set!",
			render: ({ data }) => <CompletionStep data={data} />,
			buttons: {
				nextText: 'Go to Dashboard',
				showBack: false,
			},
		},
	];

	const handleFinish = async (data: OnboardingData) => {
		setIsSubmitting(true);
		try {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 2000));
			console.log('Onboarding completed:', data);
			alert('Account created successfully!');
		} catch (error) {
			console.error('Error creating account:', error);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className="min-h-screen bg-gray-50 py-8">
			<div className="max-w-4xl mx-auto">
				<FormWizard
					steps={steps}
					initialData={{
						email: '',
						firstName: '',
						lastName: '',
						preferences: [],
						newsletter: false,
					}}
					onFinish={handleFinish}
					onCancel={() => {
						if (confirm('Are you sure you want to cancel the onboarding process?')) {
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
						key: 'onboarding-progress',
						storage: 'localStorage',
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
