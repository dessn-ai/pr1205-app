import { Component, type ReactNode } from 'react'

export class ErrorBoundary extends Component<{ children: ReactNode }, { error?: Error }> {
  state: { error?: Error } = {}
  static getDerivedStateFromError(error: Error) {
    return { error }
  }
  render() {
    if (this.state.error)
      return (
        <div style={{ padding: 48, fontFamily: 'system-ui', textAlign: 'center' }}>
          <h1>Oops!</h1>
          <p>Something went wrong. Please refresh the page.</p>
        </div>
      )
    return this.props.children
  }
}
