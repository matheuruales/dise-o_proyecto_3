import React from "react";

interface EventCardProps {
  dateLabel: string;
  time: string;
  title: string;
  description: string;
  bgColor: string;
  dateColor: string;
  dateBoxBg: string;
  buttonStyle?: string;
}


export const EventCard: React.FC<EventCardProps> = ({
  dateLabel,
  time,
  title,
  description,
  bgColor,
  dateColor,
  dateBoxBg,
  buttonStyle,
}) => (
  <div className={`flex ${bgColor} rounded-2xl shadow-event p-6 items-center gap-6`}>
    <div className="flex flex-col items-center justify-center">
      <div className={`flex flex-col items-center justify-center rounded-xl shadow-sm px-6 py-4 min-w-[120px] ${dateBoxBg}`}>
        <span className={`text-xs font-semibold mb-1 ${dateColor}`}>{dateLabel}</span>
        <span className="text-3xl font-bold text-[#232946]">{time}</span>
      </div>
    </div>
    <div className="flex-1">
      <div className="text-lg font-bold text-[#232946] font-heading">{title}</div>
      <div className="text-sm text-[#4B5563] mt-1">{description}</div>
    </div>
    <button className={buttonStyle || "ml-4 text-[#232946] hover:underline whitespace-nowrap bg-transparent border-none p-0 font-medium flex items-center gap-2"}>
      <span className="text-xl">+</span> Add to calendar
    </button>
  </div>
);
