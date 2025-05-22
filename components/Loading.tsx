"use client";

const Loading = () => {
  return (
    <div className="bg-background flex min-h-screen w-full flex-col items-center justify-center">
      <div className="relative">
        {/* Animated circles */}
        <div className="flex space-x-2">
          {[0, 1, 2, 3, 4].map((index) => (
            <div
              key={index}
              className="bg-primary h-3 w-3 animate-bounce rounded-full"
              style={{
                animationDelay: `${index * 0.16}s`,
              }}
            ></div>
          ))}
        </div>
      </div>

      <span className="text-text-light mt-5 text-lg font-medium">
        در حال بارگذاری<span className="animate-pulse">...</span>
      </span>
    </div>
  );
};

export default Loading;
