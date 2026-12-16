import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      const isRtl = typeof document !== 'undefined' && document.documentElement.dir === 'rtl';
      return (
        <div className="min-h-screen bg-[#050507] text-white flex flex-col items-center justify-center p-6 text-center">
          <p className="text-[#d4af37] font-serif-lux text-2xl tracking-[0.2em] uppercase mb-4">Not Null</p>
          <p className="text-neutral-300 mb-6 max-w-md">
            {isRtl
              ? 'حدث خطأ غير متوقع أثناء عرض الصفحة. يرجى تحديث الصفحة للمحاولة مرة أخرى.'
              : 'An unexpected error occurred while rendering this page. Please reload to try again.'}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn-gold px-6 py-3 rounded-xl font-bold"
          >
            {isRtl ? 'تحديث الصفحة' : 'Reload Page'}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
