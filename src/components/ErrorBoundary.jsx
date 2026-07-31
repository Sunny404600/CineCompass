import React from 'react'
import { useLang } from '../context/LanguageContext.jsx'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />
    }
    return this.props.children
  }
}

function ErrorFallback({ error }) {
  const { t } = useLang()
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gb-red-100 flex items-center justify-center">
          <svg className="w-8 h-8 text-gb-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="font-display text-2xl font-bold text-gb-dark-900 mb-2">
          {t('error_title') || 'Something went wrong'}
        </h2>
        <p className="text-gb-dark-400 mb-6">
          {t('error_desc') || 'We apologize for the inconvenience. Please try refreshing the page.'}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="btn-primary"
        >
          {t('refresh') || 'Refresh Page'}
        </button>
        {process.env.NODE_ENV === 'development' && (
          <pre className="mt-4 p-3 bg-gb-dark-50 rounded text-left text-xs text-gb-dark-400 overflow-auto">
            {error?.message}
          </pre>
        )}
      </div>
    </div>
  )
}
