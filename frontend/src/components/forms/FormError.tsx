export interface FormErrorProps {
  message?: string | null;
  className?: string;
}

export function FormError({ message, className = "" }: FormErrorProps) {
  if (!message) return null;
  return <p role="alert" className={`rounded-xl border border-red-500/25 bg-red-500/10 px-3.5 py-3 text-sm text-red-700 dark:text-red-300 ${className}`}>{message}</p>;
}
