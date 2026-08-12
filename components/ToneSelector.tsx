"use client";

import { useState, useEffect } from "react";
import { SlidersHorizontal, ChevronDown } from "lucide-react";
import { TONE_OPTIONS } from "@/lib/tones";

interface ToneSelectorProps {
  value: string;
  onChange: (tone: string) => void;
}

export default function ToneSelector({ value, onChange }: ToneSelectorProps) {
  const isPreset = TONE_OPTIONS.some((t) => t.label === value);
  const [isCustom, setIsCustom] = useState(!isPreset && value.length > 0);
  const [customText, setCustomText] = useState(!isPreset ? value : "");

  // Sync internal state if external value changes
  useEffect(() => {
    if (!TONE_OPTIONS.some((t) => t.label === value) && value.length > 0) {
      setIsCustom(true);
      setCustomText(value);
    }
  }, [value]);

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (val === "CUSTOM") {
      setIsCustom(true);
      onChange(customText); // Retain custom text if present
    } else {
      setIsCustom(false);
      onChange(val);
    }
  };

  const handleCustomTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setCustomText(text);
    onChange(text);
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      {/* Label with Responsive Sizing */}
      <label className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
        <SlidersHorizontal className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-violet-400 shrink-0" strokeWidth={2.2} />
        <span>Tone & Personality</span>
      </label>

      {/* Select Container */}
      <div className="relative w-full">
        <select
          value={isCustom ? "CUSTOM" : value || ""}
          onChange={handleSelectChange}
          className="w-full appearance-none bg-[#0c0c0e] border border-zinc-800 rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-zinc-300 font-medium focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all cursor-pointer pr-9 sm:pr-10 shadow-inner truncate"
        >
          <option value="" disabled className="bg-[#0c0c0e] text-zinc-500">
            Select a tone...
          </option>
          {TONE_OPTIONS.map((t) => (
            <option key={t.id} value={t.label} className="bg-[#0c0c0e] text-zinc-200 py-1">
              {t.label}
            </option>
          ))}
          <option value="CUSTOM" className="bg-[#0c0c0e] text-violet-400 font-semibold py-1">
            + Custom Tone / Style...
          </option>
        </select>

        {/* Chevron Arrow */}
        <ChevronDown className="absolute right-3 sm:right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none shrink-0" />
      </div>

      {/* Custom Text Input */}
      {isCustom && (
        <div className="mt-1 w-full">
          <input
            type="text"
            autoFocus
            value={customText}
            onChange={handleCustomTextChange}
            placeholder="e.g. Sarcastic Tech Founder, Upwork Proposal..."
            className="w-full bg-[#0c0c0e] border border-violet-500/60 rounded-xl px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-medium"
          />
        </div>
      )}
    </div>
  );
}