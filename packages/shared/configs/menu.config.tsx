import {
	Blocks,
	BriefcaseBusiness,
	CircleDollarSign,
	CirclePlay,
	FileHeart,
	Files,
	FileSpreadsheet,
	FolderInput,
	FolderOutput,
	LayoutDashboard,
	LogIn,
	LogOut,
	Mic,
	Printer,
	Settings2,
	SquareActivity,
	User2,
	UserPlus,
	Users,
} from 'lucide-react';
import { Menu, Section, PageMetadata } from '../types/menu.type';

export const Menus: Menu[] = [
	{
		label: 'General',
		subs: [
			// {
			// 	label: 'Dashboard',
			// 	to: '/',
			// 	icon: <LayoutDashboard />,
			// 	tags: ['dashboard', 'home', 'overview', 'main', 'summary'],
			// 	metadata: {
			// 		title: 'Dashboard',
			// 		description:
			// 			'View your comprehensive dashboard with patient analytics, recent activities, and key insights for your practice.',
			// 		keywords: ['dashboard', 'analytics', 'overview', 'benchmark', 'healthcare dashboard', 'patient analytics'],
			// 		openGraph: {
			// 			title: 'Dashboard',
			// 			description: 'Access your professional healthcare dashboard with real-time analytics and insights',
			// 			siteName: 'Benchmark',
			// 			type: 'website',
			// 			images: [
			// 				{
			// 					url: '/images/logo.png',
			// 					width: 1200,
			// 					height: 630,
			// 					alt: 'Benchmark Dashboard',
			// 				},
			// 			],
			// 		},
			// 		twitter: {
			// 			card: 'summary_large_image',
			// 			title: 'Dashboard',
			// 			description: 'Access your professional healthcare dashboard',
			// 		},
			// 	},
			// },
			{
				label: 'Patients',
				to: '/patients',
				icon: <User2 />,
				tags: ['patients', 'clients', 'people', 'medical', 'records'],
				metadata: {
					title: 'Patients',
					description:
						'Manage your patient records, view patient lists, add new patients, and access comprehensive patient information and medical records.',
					keywords: [
						'patients',
						'patient management',
						'medical records',
						'patient list',
						'healthcare',
						'client management',
					],
					openGraph: {
						title: 'Patient Management',
						description: 'Comprehensive patient management and medical records system',
						siteName: 'Benchmark',
						type: 'website',
						images: [
							{
								url: '/images/logo.png',
								width: 1200,
								height: 630,
								alt: 'Patient Management',
							},
						],
					},
					twitter: {
						card: 'summary_large_image',
						title: 'Patient Management',
						description: 'Manage patient records and information',
					},
				},
			},
			{
				label: 'Recording Sessions',
				to: '/recording-sessions',
				icon: <Mic />,
				tags: ['recording', 'sessions', 'audio', 'transcription', 'voice notes'],
				metadata: {
					title: 'Recording Sessions',
					description:
						'Record patient sessions, manage audio recordings, and generate automatic transcriptions for documentation and analysis.',
					keywords: [
						'recording sessions',
						'audio recording',
						'transcription',
						'voice notes',
						'patient sessions',
						'session management',
					],
					openGraph: {
						title: 'Recording Sessions',
						description: 'Record and transcribe patient sessions with ease',
						siteName: 'Benchmark',
						type: 'website',
						images: [
							{
								url: '/images/logo.png',
								width: 1200,
								height: 630,
								alt: 'Recording Sessions',
							},
						],
					},
					twitter: {
						card: 'summary_large_image',
						title: 'Recording Sessions',
						description: 'Record and manage patient sessions',
					},
				},
			},
			{
				label: 'Patient Details',
				to: '/patients/:id/detail',
				icon: <User2 />,
				tags: ['patient details', 'client details', 'medical records', 'profile', 'information'],
				metadata: {
					title: 'Patient Details',
					description:
						'View detailed patient information, medical history, test results, symptoms, and treatment programs.',
					keywords: ['patient details', 'medical records', 'patient profile', 'health information', 'test results'],
					openGraph: {
						title: 'Patient Details',
						description: 'Comprehensive patient information and medical records',
						siteName: 'Benchmark',
						type: 'profile',
						images: [
							{
								url: '/images/logo.png',
								width: 1200,
								height: 630,
								alt: 'Patient Details',
							},
						],
					},
					twitter: {
						card: 'summary_large_image',
						title: 'Patient Details',
						description: 'View detailed patient information and medical records',
					},
				},
			},
		],
	},
	{
		label: 'Resources',
		subs: [
			{
				label: 'Getting Started',
				to: '/resources/getting-started',
				icon: <CirclePlay />,
				tags: ['getting started', 'tutorial', 'onboarding', 'beginner', 'guide'],
				metadata: {
					title: 'Getting Started',
					description:
						'Step-by-step tutorials and video guides to help you get started with Benchmark. Learn how to add patients, conduct tests, and create exercise programs.',
					keywords: [
						'getting started',
						'tutorial',
						'onboarding',
						'guide',
						'benchmark tutorial',
						'video guide',
						'training',
					],
					openGraph: {
						title: 'Getting Started with Benchmark',
						description: 'Comprehensive tutorials and guides to master the Benchmark platform',
						siteName: 'Benchmark',
						type: 'website',
						images: [
							{
								url: '/images/logo.png',
								width: 1200,
								height: 630,
								alt: 'Getting Started with Benchmark',
							},
						],
					},
					twitter: {
						card: 'summary_large_image',
						title: 'Getting Started',
						description: 'Learn how to use Benchmark with our video tutorials',
					},
				},
			},
			{
				label: 'Protocols',
				to: '/resources/protocols',
				icon: <FileHeart />,
				tags: ['protocols', 'procedures', 'guidelines', 'medical', 'treatment'],
				metadata: {
					title: 'Protocols',
					description:
						'Access comprehensive medical protocols, testing procedures, and treatment guidelines for various body parts and conditions.',
					keywords: [
						'protocols',
						'medical protocols',
						'testing procedures',
						'treatment guidelines',
						'clinical protocols',
						'healthcare procedures',
					],
					openGraph: {
						title: 'Medical Protocols',
						description: 'Comprehensive medical protocols and testing procedures for healthcare professionals',
						siteName: 'Benchmark',
						type: 'website',
						images: [
							{
								url: '/images/logo.png',
								width: 1200,
								height: 630,
								alt: 'Medical Protocols',
							},
						],
					},
					twitter: {
						card: 'summary_large_image',
						title: 'Medical Protocols',
						description: 'Access comprehensive medical protocols and procedures',
					},
				},
			},
			{
				label: 'Reference List',
				to: '/resources/reference-list',
				icon: <FileSpreadsheet />,
				tags: ['reference', 'list', 'catalog', 'directory', 'lookup'],
				metadata: {
					title: 'Reference List',
					description:
						'Comprehensive reference materials, lookup tables, and catalogs for benchmarking assessments and treatment protocols.',
					keywords: [
						'reference list',
						'medical reference',
						'lookup tables',
						'catalog',
						'healthcare reference',
						'clinical reference',
					],
					openGraph: {
						title: 'Reference List',
						description: 'Comprehensive medical reference materials and lookup tables',
						siteName: 'Benchmark',
						type: 'website',
						images: [
							{
								url: '/images/logo.png',
								width: 1200,
								height: 630,
								alt: 'Reference List',
							},
						],
					},
					twitter: {
						card: 'summary_large_image',
						title: 'Reference List',
						description: 'Access comprehensive medical reference materials',
					},
				},
			},
			{
				label: 'Exercise Prescription',
				to: '/resources/exercise-prescription',
				icon: <SquareActivity />,
				tags: ['exercise', 'prescription', 'fitness', 'therapy', 'treatment'],
				metadata: {
					title: 'Exercise Prescription',
					description:
						'Resources and guidelines for exercise prescription, including block periodization, fitness programming, and risk mitigation strategies for active individuals.',
					keywords: [
						'exercise prescription',
						'fitness programming',
						'exercise therapy',
						'block periodization',
						'physical therapy',
						'rehabilitation exercises',
					],
					openGraph: {
						title: 'Exercise Prescription Resources',
						description: 'Comprehensive exercise prescription and fitness programming resources',
						siteName: 'Benchmark',
						type: 'website',
						images: [
							{
								url: '/images/logo.png',
								width: 1200,
								height: 630,
								alt: 'Exercise Prescription',
							},
						],
					},
					twitter: {
						card: 'summary_large_image',
						title: 'Exercise Prescription',
						description: 'Access exercise prescription and programming resources',
					},
				},
			},
		],
	},
	{
		label: 'Settings',
		subs: [
			// {
			// 	label: 'General',
			// 	to: '/settings/general',
			// 	icon: <Settings2 />,
			// 	tags: ['general settings', 'basic', 'configuration', 'preferences'],
			// 	metadata: {
			// 		title: 'General Settings',
			// 		description:
			// 			'Configure general application settings, preferences, and basic configuration options for your Benchmark account.',
			// 		keywords: ['general settings', 'configuration', 'preferences', 'app settings', 'account settings'],
			// 		openGraph: {
			// 			title: 'General Settings',
			// 			description: 'Configure your Benchmark application settings and preferences',
			// 			siteName: 'Benchmark',
			// 			type: 'website',
			// 			images: [
			// 				{
			// 					url: '/images/logo.png',
			// 					width: 1200,
			// 					height: 630,
			// 					alt: 'General Settings',
			// 				},
			// 			],
			// 		},
			// 		twitter: {
			// 			card: 'summary_large_image',
			// 			title: 'General Settings',
			// 			description: 'Configure your application settings',
			// 		},
			// 	},
			// },
			{
				label: 'Business Information',
				to: '/settings/business-information',
				icon: <BriefcaseBusiness />,
				tags: ['business', 'company', 'clinic', 'organization', 'info'],
				metadata: {
					title: 'Business Information',
					description:
						'Manage your clinic or organization information, including business details, contact information, and practice settings.',
					keywords: [
						'business information',
						'clinic information',
						'organization details',
						'practice settings',
						'company profile',
					],
					openGraph: {
						title: 'Business Information',
						description: 'Manage your clinic and organization information',
						siteName: 'Benchmark',
						type: 'website',
						images: [
							{
								url: '/images/logo.png',
								width: 1200,
								height: 630,
								alt: 'Business Information',
							},
						],
					},
					twitter: {
						card: 'summary_large_image',
						title: 'Business Information',
						description: 'Manage your clinic information and settings',
					},
				},
			},
			{
				label: 'Users & Practitioners',
				to: '/settings/users-practitioners',
				icon: <Users />,
				tags: ['users', 'practitioners', 'staff', 'team', 'accounts'],
				metadata: {
					title: 'Users & Practitioners',
					description:
						'Manage user accounts, practitioner profiles, staff members, and team permissions. Add, edit, or remove users from your organization.',
					keywords: [
						'user management',
						'practitioners',
						'staff management',
						'team members',
						'user accounts',
						'permissions',
					],
					openGraph: {
						title: 'Users & Practitioners Management',
						description: 'Manage users, practitioners, and staff accounts',
						siteName: 'Benchmark',
						type: 'website',
						images: [
							{
								url: '/images/logo.png',
								width: 1200,
								height: 630,
								alt: 'Users & Practitioners',
							},
						],
					},
					twitter: {
						card: 'summary_large_image',
						title: 'Users & Practitioners',
						description: 'Manage your team and user accounts',
					},
				},
			},
			// {
			// 	label: 'Integrations',
			// 	to: '/settings/integrations',
			// 	icon: <Blocks />,
			// 	tags: ['integrations', 'connections', 'api', 'third party', 'external'],
			// 	metadata: {
			// 		title: 'Integrations',
			// 		description:
			// 			'Connect third-party services and manage API integrations. Configure external connections to enhance your Benchmark experience.',
			// 		keywords: [
			// 			'integrations',
			// 			'api',
			// 			'third party services',
			// 			'connections',
			// 			'external services',
			// 			'api management',
			// 		],
			// 		openGraph: {
			// 			title: 'Integrations',
			// 			description: 'Connect and manage third-party integrations and APIs',
			// 			siteName: 'Benchmark',
			// 			type: 'website',
			// 			images: [
			// 				{
			// 					url: '/images/logo.png',
			// 					width: 1200,
			// 					height: 630,
			// 					alt: 'Integrations',
			// 				},
			// 			],
			// 		},
			// 		twitter: {
			// 			card: 'summary_large_image',
			// 			title: 'Integrations',
			// 			description: 'Manage your third-party integrations',
			// 		},
			// 	},
			// },
			{
				label: 'Clinic Subscription',
				to: '/settings/clinic-subscription',
				icon: <CircleDollarSign />,
				tags: ['subscription', 'billing', 'payment', 'plan', 'pricing'],
				metadata: {
					title: 'Clinic Subscription',
					description:
						'Manage your clinic subscription, billing information, payment methods, and pricing plans. View and update your subscription details.',
					keywords: ['subscription', 'billing', 'payment', 'pricing plan', 'clinic subscription', 'account billing'],
					openGraph: {
						title: 'Clinic Subscription',
						description: 'Manage your subscription and billing information',
						siteName: 'Benchmark',
						type: 'website',
						images: [
							{
								url: '/images/logo.png',
								width: 1200,
								height: 630,
								alt: 'Clinic Subscription',
							},
						],
					},
					twitter: {
						card: 'summary_large_image',
						title: 'Clinic Subscription',
						description: 'Manage your subscription and billing',
					},
				},
			},
			// {
			// 	label: 'Reports',
			// 	to: '/settings/reports',
			// 	icon: <Files />,
			// 	tags: ['reports', 'analytics', 'data', 'statistics', 'export'],
			// 	metadata: {
			// 		title: 'Reports',
			// 		description:
			// 			'Generate and export comprehensive reports, analytics, and statistics about your practice, patients, and activities.',
			// 		keywords: ['reports', 'analytics', 'data export', 'statistics', 'practice reports', 'patient analytics'],
			// 		openGraph: {
			// 			title: 'Reports & Analytics',
			// 			description: 'Generate comprehensive reports and analytics for your practice',
			// 			siteName: 'Benchmark',
			// 			type: 'website',
			// 			images: [
			// 				{
			// 					url: '/images/logo.png',
			// 					width: 1200,
			// 					height: 630,
			// 					alt: 'Reports & Analytics',
			// 				},
			// 			],
			// 		},
			// 		twitter: {
			// 			card: 'summary_large_image',
			// 			title: 'Reports',
			// 			description: 'Access reports and analytics',
			// 		},
			// 	},
			// },
			// {
			// 	label: 'Data Imports',
			// 	to: '/settings/data-imports',
			// 	icon: <FolderInput />,
			// 	tags: ['import', 'data', 'upload', 'migration', 'transfer'],
			// 	metadata: {
			// 		title: 'Data Imports',
			// 		description:
			// 			'Import patient data, medical records, and other information into Benchmark. Upload and migrate data from external sources.',
			// 		keywords: ['data import', 'upload data', 'data migration', 'import patients', 'bulk import', 'data transfer'],
			// 		openGraph: {
			// 			title: 'Data Imports',
			// 			description: 'Import and migrate data into Benchmark',
			// 			siteName: 'Benchmark',
			// 			type: 'website',
			// 			images: [
			// 				{
			// 					url: '/images/logo.png',
			// 					width: 1200,
			// 					height: 630,
			// 					alt: 'Data Imports',
			// 				},
			// 			],
			// 		},
			// 		twitter: {
			// 			card: 'summary_large_image',
			// 			title: 'Data Imports',
			// 			description: 'Import data into your system',
			// 		},
			// 	},
			// },
			// {
			// 	label: 'Data Exports',
			// 	to: '/settings/data-exports',
			// 	icon: <FolderOutput />,
			// 	tags: ['export', 'data', 'download', 'backup', 'transfer'],
			// 	metadata: {
			// 		title: 'Data Exports',
			// 		description:
			// 			'Export patient data, medical records, and reports. Download backups and transfer data to external systems.',
			// 		keywords: ['data export', 'download data', 'data backup', 'export patients', 'bulk export', 'data download'],
			// 		openGraph: {
			// 			title: 'Data Exports',
			// 			description: 'Export and backup your data from Benchmark',
			// 			siteName: 'Benchmark',
			// 			type: 'website',
			// 			images: [
			// 				{
			// 					url: '/images/logo.png',
			// 					width: 1200,
			// 					height: 630,
			// 					alt: 'Data Exports',
			// 				},
			// 			],
			// 		},
			// 		twitter: {
			// 			card: 'summary_large_image',
			// 			title: 'Data Exports',
			// 			description: 'Export and backup your data',
			// 		},
			// 	},
			// },
			// {
			// 	label: 'Documents & Printings',
			// 	to: '/settings/documents-printings',
			// 	icon: <Printer />,
			// 	tags: ['documents', 'printing', 'templates', 'forms', 'reports'],
			// 	metadata: {
			// 		title: 'Documents & Printings',
			// 		description:
			// 			'Manage document templates, printing settings, and form configurations. Customize documents and reports for your practice.',
			// 		keywords: ['documents', 'printing', 'templates', 'forms', 'document templates', 'print settings'],
			// 		openGraph: {
			// 			title: 'Documents & Printings',
			// 			description: 'Manage document templates and printing settings',
			// 			siteName: 'Benchmark',
			// 			type: 'website',
			// 			images: [
			// 				{
			// 					url: '/images/logo.png',
			// 					width: 1200,
			// 					height: 630,
			// 					alt: 'Documents & Printings',
			// 				},
			// 			],
			// 		},
			// 		twitter: {
			// 			card: 'summary_large_image',
			// 			title: 'Documents & Printings',
			// 			description: 'Manage documents and printing',
			// 		},
			// 	},
			// },
			{
				label: 'Log Out',
				to: '/login',
				icon: <LogOut />,
				tags: ['logout', 'exit', 'sign out', 'disconnect'],
			},
		],
	},
];

export const AuthMenu: Menu['subs'] = [
	{
		label: 'Login',
		to: '/login',
		icon: <LogIn />,
		tags: ['login', 'sign in', 'authentication', 'access', 'account'],
		metadata: {
			title: 'Login',
			description:
				'Sign in to your Benchmark account to access patient management, testing protocols, and exercise prescription tools.',
			keywords: ['login', 'sign in', 'authentication', 'benchmark login', 'account access', 'healthcare login'],
			openGraph: {
				title: 'Login to Benchmark',
				description: 'Sign in to access your Benchmark healthcare management platform',
				siteName: 'Benchmark',
				type: 'website',
				images: [
					{
						url: '/images/logo.png',
						width: 1200,
						height: 630,
						alt: 'Benchmark Login',
					},
				],
			},
			twitter: {
				card: 'summary_large_image',
				title: 'Login',
				description: 'Sign in to your Benchmark account',
			},
		},
	},
	{
		label: 'Sign Up',
		to: '/signup',
		icon: <UserPlus />,
		tags: ['signup', 'register', 'create account', 'sign up', 'registration'],
		metadata: {
			title: 'Sign Up',
			description:
				'Create a new Benchmark account to start managing patients, conducting assessments, and creating personalized exercise programs.',
			keywords: [
				'signup',
				'register',
				'create account',
				'benchmark signup',
				'account registration',
				'healthcare signup',
			],
			openGraph: {
				title: 'Sign Up for Benchmark',
				description: 'Create your Benchmark account and start managing patients effectively',
				siteName: 'Benchmark',
				type: 'website',
				images: [
					{
						url: '/images/logo.png',
						width: 1200,
						height: 630,
						alt: 'Benchmark Sign Up',
					},
				],
			},
			twitter: {
				card: 'summary_large_image',
				title: 'Sign Up',
				description: 'Create your Benchmark account',
			},
		},
	},
];

/**
 * System Pages Configuration
 * Pages that have metadata but should NOT appear in navigation menus
 * These are typically error pages, system pages, or special pages
 */
export const SystemPages: Record<string, PageMetadata> = {
	'/unauthorized': {
		title: 'Unauthorized Access',
		description:
			'You do not have permission to access this page. Please contact an administrator if you think this is a mistake.',
		keywords: ['unauthorized', 'access denied', 'forbidden', 'permission error'],
		openGraph: {
			title: 'Unauthorized Access',
			description: 'Access denied - insufficient permissions',
			siteName: 'Benchmark',
			type: 'website',
			images: [
				{
					url: '/images/logo.png',
					width: 1200,
					height: 630,
					alt: 'Unauthorized Access',
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title: 'Unauthorized Access',
			description: 'Access denied - insufficient permissions',
		},
	},
};

export const menuPathToSubject: Record<string, string> = {
	'/': 'Dashboard',
	'/patients': 'Patients',
	'/patients/:id/detail': 'PatientDetails',
	'/recording-sessions': 'RecordingSessions',
	'/unauthorized': 'Unauthorized',
	'/resources/getting-started': 'Resources',
	'/resources/protocols': 'Resources',
	'/resources/reference-list': 'Resources',
	'/resources/exercise-prescription': 'Resources',
	'/settings/general': 'GeneralSettings',
	'/settings/business-information': 'BusinessInformation',
	'/settings/business-information/edit/:id': 'BusinessInformation',
	'/settings/users-practitioners': 'Users',
	'/settings/users-practitioners/add': 'Users',
	'/settings/users-practitioners/edit/:id': 'Users',
	'/settings/integrations': 'Integrations',
	'/settings/clinic-subscription': 'Subscription',
	'/settings/reports': 'Reports',
	'/settings/data-imports': 'DataImports',
	'/settings/data-exports': 'DataExports',
	'/settings/documents-printings': 'Documents',
};

export const Tutorials: Section[] = [
	{
		id: '1',
		title: 'Full playlist',
		videos: [
			{
				id: '1',
				title: 'Full playlist',
				description:
					'A step-by-step video playlist designed to guide you through every feature of the Benchmark software, from setting up tests to interpreting results and creating personalised exercise programs.',
				duration: 'playlist',
				url: 'https://www.youtube.com/playlist?list=PLMh6m8m2WyJ-k3vhy997V3hByZklysVQB',
				thumbnail: 'https://img.youtube.com/vi/zmWGZ4f5cnU/hqdefault.jpg',
			},
		],
	},
	{
		id: '2',
		title: 'How to Add a patient',
		videos: [
			{
				id: '1',
				title: 'Add patient',
				description:
					'In this video, I guide you through managing patients in Benchmark. Learn how to access existing patient information, create new patient profiles, and input crucial demographic and activity data. Discover strategies to support patients with varying activity levels and find resources for risk mitigation and exercise compliance.',
				duration: '1:01',
				url: 'https://www.youtube.com/watch?v=zmWGZ4f5cnU&list=PLMh6m8m2WyJ-k3vhy997V3hByZklysVQB',
				thumbnail: 'https://img.youtube.com/vi/zmWGZ4f5cnU/hqdefault.jpg',
			},
		],
	},
	{
		id: '3',
		title: 'Symptom Tab',
		videos: [
			{
				id: '1',
				title: 'Symptom Tab',
				description:
					'In this video, I demonstrate how to navigate the symptom tab and how to collect and interpret patient reported outcome measures.',
				duration: '1:12',
				url: 'https://www.youtube.com/watch?v=8A3QVyg8SZ4&list=PLMh6m8m2WyJ-k3vhy997V3hByZklysVQB&index=3',
				thumbnail: 'https://img.youtube.com/vi/8A3QVyg8SZ4/hqdefault.jpg',
			},
		],
	},
	{
		id: '4',
		title: 'Testing Tab',
		videos: [
			{
				id: '1',
				title: 'Testing Tab',
				description:
					'In this video, I guide you through the process of entering patient data and selecting tests for assessment. Basic tests using a phone-based inclinometer are quick and easy, while comprehensive tests offer a detailed patient function summary. Remember to click on test names to access protocols and select tests based on specific adaptations. The estimated test battery completion time is conveniently displayed at the bottom of the screen.',
				duration: '1:07',
				url: 'https://www.youtube.com/watch?v=Hcz0kNPdT-Q&list=PLMh6m8m2WyJ-k3vhy997V3hByZklysVQB&index=4',
				thumbnail: 'https://img.youtube.com/vi/Hcz0kNPdT-Q/hqdefault.jpg',
			},
		],
	},
	{
		id: '5',
		title: 'Results Tab',
		videos: [
			{
				id: '1',
				title: 'Results Tab',
				description:
					'In this video, I explain how to interpret and utilise patient test results effectively. I demonstrate how to access and analyse the results, including understanding the different columns and converting scores into percentages. I also show how to interpret the color-coded scores and access a detailed bar graph view for better analysis. Lastly, I highlight the option to add selected tests to the results program to use data to guide patient exercises.',
				duration: '1:40',
				url: 'https://www.youtube.com/watch?v=C6PgTS_JDEE&list=PLMh6m8m2WyJ-k3vhy997V3hByZklysVQB&index=5',
				thumbnail: 'https://img.youtube.com/vi/C6PgTS_JDEE/hqdefault.jpg',
			},
		],
	},
	{
		id: '6',
		title: 'Programs Tab',
		videos: [
			{
				id: '1',
				title: 'Programs Tab',
				description:
					'In this video, I guide you through adding and viewing test results to the Program tab. I explain how exercises are automatically added for each adaptation and how you can adjust them using the arrows and edit button. I also show how to add more exercises and interpret the total sets per week. Make sure to follow these steps for effective programming!.',
				duration: '1:17',
				url: 'https://www.youtube.com/watch?v=oyLA68lE4js&list=PLMh6m8m2WyJ-k3vhy997V3hByZklysVQB&index=6',
				thumbnail: 'https://img.youtube.com/vi/oyLA68lE4js/hqdefault.jpg',
			},
		],
	},
	{
		id: '7',
		title: 'Test comparison Tab',
		videos: [
			{
				id: '1',
				title: 'Test comparison Tab',
				description:
					"In this video, I demonstrate how to track a patient's progress over time using the Test Comparison tab. By inputting test dates and selecting specific tests, you can visualize their progress on a graph.",
				duration: '0:58',
				url: 'https://www.youtube.com/watch?v=Q1tgOlNYUu4&list=PLMh6m8m2WyJ-k3vhy997V3hByZklysVQB&index=7',
				thumbnail: 'https://img.youtube.com/vi/Q1tgOlNYUu4/hqdefault.jpg',
			},
		],
	},
	{
		id: '8',
		title: 'Protocols',
		videos: [
			{
				id: '1',
				title: 'Protocols',
				description:
					'In this video, I guide you through accessing the Resources and Protocols sections for benchmarking. The Resources section, found on the left-hand panel, offers detailed information on various benchmarking stages. The Protocols section displays protocols for different body parts. I demonstrate how to access adaptations, tests, and specific protocols efficiently.',
				duration: '0:55',
				url: 'https://www.youtube.com/watch?v=JtfWgmTivEI&list=PLMh6m8m2WyJ-k3vhy997V3hByZklysVQB&index=8',
				thumbnail: 'https://img.youtube.com/vi/JtfWgmTivEI/hqdefault.jpg',
			},
		],
	},
	{
		id: '9',
		title: 'Exercise Prescription',
		videos: [
			{
				id: '1',
				title: 'Help Tab',
				description:
					'In this video, I discuss the valuable resources available in the resources tab related to exercise prescription. I highlight articles on block periodisation for programming multiple adaptations simultaneously, increasing exercise levels in active individuals based on their activity score, and mitigating risk factors in highly active individuals',
				duration: '0:49',
				url: 'https://www.youtube.com/watch?v=95DaA5dlJgY&list=PLMh6m8m2WyJ-k3vhy997V3hByZklysVQB&index=9',
				thumbnail: 'https://img.youtube.com/vi/95DaA5dlJgY/hqdefault.jpg',
			},
		],
	},
];
