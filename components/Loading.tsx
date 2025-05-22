"use client";

import React from "react";

const Loading = () => {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-gradient-to-b from-white to-gray-100">
      <div className="relative">
        {/* Animated circles */}
        <div className="flex space-x-2">
          {[0, 1, 2, 3, 4].map((index) => (
            <div
              key={index}
              className="bg-primary h-3 w-3 rounded-full"
              style={{
                animation: `bounce 1.4s infinite ease-in-out both`,
                animationDelay: `${index * 0.16}s`,
              }}
            ></div>
          ))}
        </div>

        {/* Shadow effect */}
        <div className="via-primary/30 mt-4 h-1 w-full rounded-full bg-gradient-to-r from-transparent to-transparent"></div>
      </div>

      <span className="mt-8 text-lg font-medium text-gray-700 dark:text-gray-300">
        در حال بارگذاری<span className="animate-pulse">...</span>
      </span>

      {/* Add global styles for the animation */}
      <style jsx global>{`
        @keyframes bounce {
          0%,
          80%,
          100% {
            transform: scale(0);
            opacity: 0.5;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default Loading;
