import React from "react";

interface ServerErrorProps {
  error: string;
  closModal: () => void;
}

const ServerError: React.FC<ServerErrorProps> = ({ error, closModal }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-surface animate-fade-in w-full max-w-md rounded-lg p-6 shadow-xl">
        <div className="flex flex-col items-center space-y-4">
          <div className="rounded-full bg-red-100 p-3 text-red-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <p className="text-text-dark text-center text-base font-medium">{error}</p>
          <button
            onClick={() => {
              closModal();
            }}
            className="bg-primary hover:bg-primary/90 rounded-md px-6 py-3 font-medium text-white shadow-sm transition-all duration-150 hover:shadow-md active:scale-98 active:transform"
          >
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServerError;
