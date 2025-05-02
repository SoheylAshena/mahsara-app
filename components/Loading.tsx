import React from "react";

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] w-full  rounded-xl ">
      <div className="w-16 h-16 border-4 border-t-transparent border-primary rounded-full animate-spin mb-4"></div>
      <span className="text-lg font-bold text-primary animate-pulse">
        یکم صبور باش...
      </span>
    </div>
  );
};

export default Loading;
