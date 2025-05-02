interface ErrorMessageProps {
  message: string;
}

const ErrorMessage = ({ message }: ErrorMessageProps) =>
  message ? (
    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700">
      {message}
    </div>
  ) : null;

export default ErrorMessage;
