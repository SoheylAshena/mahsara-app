interface ErrorMessageProps {
  message?: string | null;
}

const ErrorMessage = ({ message }: ErrorMessageProps) => {
  if (!message) return null;

  return (
    <div className="rounded-xl border-2 border-red-300 bg-red-50 p-4 text-sm font-medium text-red-700">{message}</div>
  );
};

export default ErrorMessage;
