export type StepId = string;
export type ValidationErrors = Record<string, string | string[]>;

export interface WizardContext<TData = Record<string, any>> {
  // Core state
  data: TData;
  stepId: StepId;
  currentStepIndex: number;
  totalSteps: number;
  
  // Navigation
  goTo: (id: StepId) => Promise<boolean>;
  goNext: () => Promise<boolean>;
  goBack: () => Promise<boolean>;
  canGoNext: boolean;
  canGoBack: boolean;
  
  // Data management
  setData: <K extends keyof TData>(patch: Partial<TData> | ((prev: TData) => Partial<TData>)) => void;
  resetData: () => void;
  
  // Validation
  errors: ValidationErrors;
  isValid: boolean;
  validateStep: () => Promise<boolean>;
  
  // State flags
  isLoading: boolean;
  isInitializing: boolean;
  isSubmitting: boolean;
  
  // Utilities
  cancelToken: AbortSignal;
  analytics: WizardAnalytics;
}

export interface StepConfig<TStepData = any, TGlobalData = any> {
  id: StepId;
  title: string;
  description?: string;
  
  // Lifecycle hooks
  onInit?: (ctx: WizardContext<TGlobalData>) => void | Promise<void>;
  onEnter?: (ctx: WizardContext<TGlobalData>) => void | Promise<void>;
  onExit?: (ctx: WizardContext<TGlobalData>) => boolean | Promise<boolean>;
  onNextStep?: (ctx: WizardContext<TGlobalData>) => boolean | Promise<boolean>;
  onBackStep?: (ctx: WizardContext<TGlobalData>) => boolean | Promise<boolean>;
  
  // Rendering
  render: (ctx: WizardContext<TGlobalData>) => React.ReactNode;
  skeleton?: React.ReactNode;
  
  // Validation
  validate?: (
    data: TStepData,
    globalData: TGlobalData,
    ctx: WizardContext<TGlobalData>
  ) => void | ValidationErrors | Promise<void | ValidationErrors>;
  
  // Conditional logic
  shouldShow?: (data: TGlobalData) => boolean | Promise<boolean>;
  shouldBlock?: (data: TGlobalData) => boolean | string | Promise<boolean | string>;
  
  // Step configuration
  buttons?: Partial<StepButtons>;
  loading?: StepLoadingConfig;
  metadata?: Record<string, any>;
  
  // Advanced features
  persistData?: boolean;
  trackAnalytics?: boolean;
  focusTarget?: string | ((element: HTMLElement) => HTMLElement | null);
}

export interface StepButtons {
  nextText: string;
  backText: string;
  showNext: boolean;
  showBack: boolean;
  showCancel: boolean;
  nextDisabled: boolean;
  backDisabled: boolean;
  nextVariant: 'primary' | 'secondary' | 'dark' | 'white' | 'outline';
  custom: React.ReactNode;
  onNext?: () => void | Promise<void>;
  onBack?: () => void | Promise<void>;
}

export interface StepLoadingConfig {
  showDuringInit: boolean;
  showDuringValidation: boolean;
  message: string;
  skeleton: React.ReactNode;
  overlay: boolean;
}

export interface FormWizardProps<TData = Record<string, any>> {
  // Configuration
  steps: StepConfig<any, TData>[];
  initialStepId?: StepId;
  initialData?: Partial<TData>;
  
  // Event handlers
  onNext?: (ctx: WizardContext<TData>) => void | Promise<void>;
  onBack?: (ctx: WizardContext<TData>) => void | Promise<void>;
  onFinish?: (data: TData, ctx: WizardContext<TData>) => void | Promise<void>;
  onCancel?: (data: TData) => void | Promise<void>;
  onStepChange?: (newStepId: StepId, oldStepId: StepId, data: TData) => void;
  onError?: (error: Error, stepId: StepId, context: WizardContext<TData>) => void;
  
  // Customization
  header?: React.ComponentType<WizardHeaderProps<TData>> | React.ReactNode | false;
  footer?: React.ComponentType<WizardFooterProps<TData>> | React.ReactNode | false;
  progress?: ProgressConfig | React.ComponentType<ProgressProps<TData>> | false;
  
  // Behavior
  allowSkipInvalid?: boolean;
  allowBackOnInvalid?: boolean;
  blockNavigationWhileLoading?: boolean;
  keyboardNavigation?: boolean;
  showCloseButton?: boolean;
  autoSave?: AutoSaveConfig;
  persistence?: PersistenceConfig;
  
  // Styling
  className?: string;
  style?: React.CSSProperties;
  classNames?: Partial<WizardClassNames>;
  
  // Internationalization
  i18n?: Partial<WizardI18n>;
  
  // Advanced features
  analytics?: AnalyticsConfig;
  validation?: ValidationConfig;
  routing?: RoutingConfig;
}

export interface WizardHeaderProps<TData = any> {
  context: WizardContext<TData>;
  steps: StepConfig[];
  className?: string;
}

export interface WizardFooterProps<TData = any> {
  context: WizardContext<TData>;
  className?: string;
}

export interface ProgressProps<TData = any> {
  context: WizardContext<TData>;
  steps: StepConfig[];
  config: ProgressConfig;
}

export interface WizardAnalytics {
  trackStepView: (stepId: StepId) => void;
  trackStepComplete: (stepId: StepId, timeSpent: number) => void;
  trackValidationError: (stepId: StepId, errors: ValidationErrors) => void;
  trackNavigation: (from: StepId, to: StepId, method: 'next' | 'back' | 'goto') => void;
}

export interface AutoSaveConfig {
  enabled: boolean;
  debounceMs: number;
  storage: 'localStorage' | 'sessionStorage' | 'custom';
  key: string;
  onSave?: (data: any) => void | Promise<void>;
  onRestore?: (data: any) => any;
}

export interface PersistenceConfig {
  key: string;
  storage: Storage | 'localStorage' | 'sessionStorage';
  include?: string[];
  exclude?: string[];
  ttl?: number;
}

export interface ProgressConfig {
  type: 'dots' | 'numbers' | 'bar' | 'steps';
  showLabels: boolean;
  showCompleted: boolean;
  clickable: boolean;
  position: 'top' | 'bottom' | 'sidebar';
}

export interface ValidationConfig {
  validateOnChange: boolean;
  validateOnBlur: boolean;
  showErrorsImmediately: boolean;
  debounceMs: number;
  stopOnFirstError: boolean;
}

export interface AnalyticsConfig {
  enabled: boolean;
  provider: 'custom' | 'google' | 'segment';
  trackSteps: boolean;
  trackValidation: boolean;
  trackTiming: boolean;
}

export interface RoutingConfig {
  enabled: boolean;
  basePath: string;
  syncWithUrl: boolean;
  preserveQuery: boolean;
}

export interface WizardClassNames {
  container: string;
  header: string;
  content: string;
  footer: string;
  sidebar: string;
  progressBar: string;
  step: string;
  stepActive: string;
  stepCompleted: string;
  buttons: string;
  button: string;
  error: string;
}

export interface WizardI18n {
  next: string;
  back: string;
  cancel: string;
  finish: string;
  submit: string;
  skip: string;
  loading: string;
  validationError: string;
  required: string;
  stepProgress: string;
}

// Internal state interfaces
export interface WizardState<TData = any> {
  currentStepId: StepId;
  currentStepIndex: number;
  data: TData;
  errors: ValidationErrors;
  isLoading: boolean;
  isInitializing: boolean;
  isSubmitting: boolean;
  visitedSteps: Set<StepId>;
  stepStartTime: number;
}

export interface WizardAction<TData = any> {
  type: 'SET_STEP' | 'SET_DATA' | 'SET_ERRORS' | 'SET_LOADING' | 'RESET' | 'MERGE_DATA';
  payload?: any;
}

// Hook return types
export interface UseWizardStateReturn<TData = any> {
  state: WizardState<TData>;
  dispatch: React.Dispatch<WizardAction<TData>>;
  context: WizardContext<TData>;
}

export interface UseStepNavigationReturn {
  canGoNext: boolean;
  canGoBack: boolean;
  goNext: () => Promise<boolean>;
  goBack: () => Promise<boolean>;
  goTo: (stepId: StepId) => Promise<boolean>;
}

export interface UseValidationReturn {
  errors: ValidationErrors;
  isValid: boolean;
  validateStep: (stepId?: StepId) => Promise<boolean>;
  clearErrors: () => void;
  setErrors: (errors: ValidationErrors) => void;
}

export interface UseAsyncOperationReturn {
  isLoading: boolean;
  error: Error | null;
  execute: <T>(operation: () => Promise<T>) => Promise<T>;
  cancel: () => void;
}