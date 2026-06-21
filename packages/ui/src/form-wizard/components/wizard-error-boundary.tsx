import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: (error: Error, errorInfo: ErrorInfo) => ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class WizardErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ errorInfo });
    
    console.error('Wizard Error Boundary caught an error:', error, errorInfo);
    
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError && this.state.error) {
      if (this.props.fallback) {
        return this.props.fallback(this.state.error, this.state.errorInfo!);
      }

      return (
        <div
          className="wizard-error-boundary"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '400px',
            padding: '2rem',
            backgroundColor: 'var(--surface)',
            borderRadius: '8px'
          }}
        >
          <div
            className="error-container"
            style={{
              maxWidth: '500px',
              textAlign: 'center',
              padding: '2rem',
              border: '1px solid var(--border)',
              borderRadius: '8px'
            }}
          >
            <h2
              className="error-title"
              style={{
                fontSize: '1.5rem',
                fontWeight: 600,
                color: 'var(--color-danger)',
                marginBottom: '1rem'
              }}
            >
              Something went wrong
            </h2>
            <p
              className="error-description"
              style={{
                color: 'var(--text-secondary)',
                marginBottom: '1.5rem',
                lineHeight: 1.5
              }}
            >
              The wizard encountered an unexpected error. Please try refreshing the page or contact support if the problem persists.
            </p>
            <details
              className="error-details"
              style={{
                marginBottom: '1.5rem',
                textAlign: 'left'
              }}
            >
              <summary
                style={{
                  cursor: 'pointer',
                  fontWeight: 500,
                  color: 'var(--color-gray-600)',
                  marginBottom: '0.5rem'
                }}
              >
                Error Details
              </summary>
              <pre
                className="error-stack"
                style={{
                  backgroundColor: 'var(--color-gray-50)',
                  border: '1px solid var(--border)',
                  borderRadius: '4px',
                  padding: '1rem',
                  fontSize: '0.75rem',
                  lineHeight: 1.4,
                  whiteSpace: 'pre-wrap',
                  overflowX: 'auto',
                  maxHeight: '200px',
                  overflowY: 'auto'
                }}
              >
                {this.state.error.toString()}
                {this.state.errorInfo?.componentStack}
              </pre>
            </details>
            <button
              onClick={() => this.setState({ hasError: false, error: null, errorInfo: null })}
              className="error-retry-button"
              style={{
                backgroundColor: 'var(--color-info)',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '6px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'background-color 0.2s ease'
              }}
              onFocus={(e) => e.currentTarget.style.boxShadow = '0 0 0 3px var(--ring-primary)'}
              onBlur={(e) => e.currentTarget.style.boxShadow = 'none'}
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}