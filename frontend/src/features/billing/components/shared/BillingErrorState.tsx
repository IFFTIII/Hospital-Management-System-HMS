export function BillingErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-sm text-red-600">{message}{onRetry && <button onClick={onRetry} className="ml-3 underline">Try again</button>}</div>;
}
