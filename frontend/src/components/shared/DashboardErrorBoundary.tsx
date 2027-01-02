
"use client";

import React, { Component, type ErrorInfo, type ReactNode } from "react";

interface DashboardErrorBoundaryProps {
  children: ReactNode;
}

interface DashboardErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class DashboardErrorBoundary extends Component<
  DashboardErrorBoundaryProps,
  DashboardErrorBoundaryState
> {
  state: DashboardErrorBoundaryState = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  static getDerivedStateFromError(
    error: Error
  ): Partial<DashboardErrorBoundaryState> {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ errorInfo });

    if (process.env.NODE_ENV === "development") {
      console.error("HMS Dashboard Error:", error);
      console.error("Component Stack:", errorInfo.componentStack);
    }
  }

  handleRetry = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      const isDevelopment = process.env.NODE_ENV === "development";

      return (
        <main className="flex min-h-[70vh] items-center justify-center p-6">
          <section
            role="alert"
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-red-500/20 bg-white shadow-xl dark:bg-[#171719]"
          >
            <div className="border-b border-red-500/15 bg-red-500/5 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/10 text-red-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 9v4" />
                    <path d="M12 17h.01" />
                    <path d="M10.3 3.9 1.8 18.5a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
                  </svg>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-red-700 dark:text-red-400">
                    Dashboard Error
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Something went wrong while displaying this page.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-5 p-6">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                The dashboard could not render correctly. You can try again
                or reload the page.
              </p>

              {isDevelopment && this.state.error && (
                <div className="space-y-3">
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-red-600">
                      Developer Error Details
                    </p>

                    <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-red-500/20 bg-gray-100 p-4 text-xs text-red-700 dark:bg-black/40 dark:text-red-300">
                      {this.state.error.name}: {this.state.error.message}
                    </pre>
                  </div>

                  {this.state.errorInfo?.componentStack && (
                    <details className="rounded-xl border border-gray-200 dark:border-white/10">
                      <summary className="cursor-pointer p-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                        Component Stack Trace
                      </summary>

                      <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words border-t border-gray-200 p-4 text-xs text-gray-600 dark:border-white/10 dark:text-gray-400">
                        {this.state.errorInfo.componentStack}
                      </pre>
                    </details>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={this.handleRetry}
                  className="rounded-lg bg-[#68263d] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#7d304a]"
                >
                  Try Again
                </button>

                <button
                  type="button"
                  onClick={this.handleReload}
                  className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 dark:border-white/15 dark:text-gray-300 dark:hover:bg-white/5"
                >
                  Reload Dashboard
                </button>
              </div>

              {!isDevelopment && (
                <p className="text-xs text-gray-500 dark:text-gray-500">
                  If this problem continues, contact your system administrator.
                </p>
              )}
            </div>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
