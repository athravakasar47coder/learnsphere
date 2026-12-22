import { Component } from 'react'
import ErrorFallback from './ErrorFallback.jsx'

export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('LearnSphere encountered an unhandled rendering error.', error, errorInfo)
  }

  render() {
    if (this.state.hasError) return <ErrorFallback />
    return this.props.children
  }
}
