import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error:', error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="not-found" role="alert">
          <div className="not-found__inner">
            <p className="not-found__eyebrow">Thika Sports Club</p>
            <h1 className="not-found__heading">Something Went Wrong</h1>
            <p className="not-found__body">
              Please reload the page to continue exploring Thika Sports Club.
            </p>
            <button
              type="button"
              className="split__cta"
              onClick={() => window.location.reload()}
            >
              Reload Page
            </button>
          </div>
        </section>
      )
    }

    return this.props.children
  }
}
