import React from "react";

interface TimeFrameProps {
  timeFrame: number;
  setTimeFrame: (timeFrame: number) => void;
}

const TimeFrame: React.FC<TimeFrameProps> = ({ timeFrame, setTimeFrame }) => {
  const timeFrameOptions = [
    { value: 1, label: "روزانه" },
    { value: 7, label: "هفتگی" },
    { value: 30, label: "ماهانه" },
    { value: 180, label: "شش ماهه" },
    { value: 365, label: "سالانه" },
  ];

  return (
    <div className="flex rounded-sm bg-white/80 p-1.5 shadow-sm">
      {timeFrameOptions.map((option) => (
        <button
          key={option.value}
          onClick={() => setTimeFrame(option.value)}
          className={`rounded-sm px-4 py-2 text-sm font-bold transition-all duration-300 ${
            timeFrame === option.value
              ? "from-primary bg-indigo-600 text-white shadow-md"
              : "text-gray-600 hover:shadow-sm"
          }`}
        >
          {timeFrame === option.value && <span className="inset-0 rounded-full bg-white/20"></span>}
          <span>{option.label}</span>
        </button>
      ))}
    </div>
  );
};

export default TimeFrame;
