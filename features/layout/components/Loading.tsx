import React from "react";
import { BiLoaderAlt } from "react-icons/bi";

const Loading = () => {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center rounded-md">
      <BiLoaderAlt className="text-primary mb-4 h-12 w-12 animate-spin" />
      <span className="text-md text-text-light font-medium">در حال بارگذاری...</span>
    </div>
  );
};

export default Loading;
