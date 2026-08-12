"use client";

import { LucideIcon } from "lucide-react";

interface SliderFieldProps {
  icon: LucideIcon;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  helper: string;
  onChange: (value: number) => void;
}

export default function SliderField({
  icon: Icon,
  label,
  value,
  min,
  max,
  step,
  helper,
  onChange,
}: SliderFieldProps) {
  const percent = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

  return (
    <div className="flex flex-col gap-2 sm:gap-2.5 p-3 sm:p-3.5 rounded-xl bg-[#0c0c0e] border border-zinc-800 shadow-inner w-full">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white shrink-0">
          <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-violet-400" strokeWidth={2.2} />
          <span>{label}</span>
        </div>
        <span className="text-[11px] sm:text-xs font-mono font-bold text-violet-300 bg-violet-950/80 border border-violet-800/80 rounded px-1.5 sm:px-2 py-0.5 tabular-nums shrink-0">
          {value.toFixed(2)}
        </span>
      </div>

      {/* Range Slider Container */}
      <div className="relative h-6 flex items-center my-0.5 touch-none">
        {/* Track Background */}
        <div className="absolute inset-x-0 h-1.5 rounded-full bg-zinc-800 pointer-events-none" />

        {/* Active Fill Bar */}
        <div
          className="absolute h-1.5 rounded-full bg-violet-500 shadow-xs shadow-violet-500/50 pointer-events-none"
          style={{ width: `${percent}%` }}
        />

        {/* Interactive Input */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          aria-label={label}
          className="relative w-full h-6 appearance-none bg-transparent cursor-pointer z-10 focus:outline-none 
            [&::-webkit-slider-thumb]:appearance-none 
            [&::-webkit-slider-thumb]:w-4 
            [&::-webkit-slider-thumb]:h-4 
            [&::-webkit-slider-thumb]:rounded-full 
            [&::-webkit-slider-thumb]:bg-white 
            [&::-webkit-slider-thumb]:border-2 
            [&::-webkit-slider-thumb]:border-violet-500 
            [&::-webkit-slider-thumb]:shadow-md 
            hover:[&::-webkit-slider-thumb]:scale-125 
            [&::-moz-range-thumb]:w-4 
            [&::-moz-range-thumb]:h-4 
            [&::-moz-range-thumb]:rounded-full 
            [&::-moz-range-thumb]:bg-white 
            [&::-moz-range-thumb]:border-2 
            [&::-moz-range-thumb]:border-violet-500 
            [&::-moz-range-thumb]:shadow-md 
            [&::-moz-range-thumb]:border-none
            transition-all"
        />
      </div>

      {/* Helper Subtext */}
      <p className="text-[10px] sm:text-[11px] text-zinc-400 font-medium leading-normal">{helper}</p>
    </div>
  );
}