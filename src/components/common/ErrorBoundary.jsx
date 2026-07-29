import { Component } from 'react';
import { AlertOctagon } from 'lucide-react';
import Button from '@/components/ui/Button';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Unhandled UI error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container-page flex min-h-[70vh] flex-col items-center justify-center text-center">
          <AlertOctagon className="mb-6 h-16 w-16 text-red-400" />
          <h1 className="text-2xl font-bold">Something went wrong</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            An unexpected error occurred while rendering this page.
          </p>
          <Button className="mt-6" onClick={() => window.location.reload()}>
            Reload page
          </Button>
        </div>
      );
    }
    return this.props.children;
  }
}
