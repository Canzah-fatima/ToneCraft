"use client";

import { motion } from "framer-motion";
import { Linkedin, Instagram, Mail, Twitter, Check, Share2 } from "lucide-react";
import { PLATFORM_RULES, PLATFORMS, Platform } from "@/lib/platformRules";
import { cn } from "@/lib/utils";

const PLATFORM_ICONS: Record<Platform, React.ElementType> = {
  LinkedIn: Linkedin,
  Instagram: Instagram,
  Email: Mail,
  "Twitter/X": Twitter,
};

interface PlatformSelectorProps {
  value: Platform;
  onChange: (platform: Platform) => void;
}

export default function PlatformSelector({ value, onChange }: PlatformSelectorProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      {/* High-Contrast White Heading */}
      <span className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
        <Share2 className="w-4 h-4 text-violet-400" strokeWidth={2.2} />
        Target Platform
      </span>

      {/* 
        Mobile: Horizontal swipe container with snap-align
        Tablet/Desktop (sm+): Clean 2x2 grid
      */}
      <div className="flex sm:grid sm:grid-cols-2 gap-2.5 sm:gap-3 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 scrollbar-none snap-x snap-mandatory -mx-1 px-1 sm:mx-0 sm:px-0">
        {PLATFORMS.map((platform) => {
          const active = platform === value;
          const rule = PLATFORM_RULES[platform];
          const Icon = PLATFORM_ICONS[platform];

          return (
            <button
              key={platform}
              type="button"
              onClick={() => onChange(platform)}
              aria-pressed={active}
              className={cn(
                "relative flex flex-col justify-between gap-2.5 sm:gap-3 rounded-xl border p-3 sm:p-3.5 text-left transition-all duration-200 cursor-pointer min-h-[84px] sm:min-h-[96px]",
                // Mobile layout sizing (fixed width for swipe snap)
                "min-w-[140px] xs:min-w-[160px] sm:min-w-0 flex-1 snap-start shrink-0 sm:shrink",
                active
                  ? "border-violet-500 bg-violet-950/40 ring-1 ring-violet-500 shadow-md shadow-violet-500/10"
                  : "border-zinc-800 bg-[#0c0c0e] hover:border-zinc-700 hover:bg-zinc-900/50"
              )}
            >
              {/* Icon & Checkmark Badge */}
              <div className="flex items-center justify-between w-full">
                <div
                  className={cn(
                    "p-1.5 sm:p-2 rounded-lg transition-colors shrink-0",
                    active
                      ? "bg-violet-600 text-white"
                      : "bg-zinc-900 text-zinc-400 border border-zinc-800"
                  )}
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2} />
                </div>

                {active && (
                  <motion.div
                    layoutId="platform-check"
                    className="w-4 h-4 rounded-full bg-violet-500 flex items-center justify-center shadow-xs shrink-0"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  >
                    <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                  </motion.div>
                )}
              </div>

              {/* Title & Subtitle */}
              <div className="w-full min-w-0">
                <div
                  className={cn(
                    "text-xs sm:text-sm font-bold tracking-tight truncate",
                    active ? "text-white" : "text-zinc-200"
                  )}
                >
                  {platform}
                </div>
                <div
                  className={cn(
                    "text-[10px] sm:text-[11px] mt-0.5 font-medium truncate",
                    active ? "text-violet-200" : "text-zinc-500"
                  )}
                >
                  {rule.maxChars ? `${rule.maxChars} char cap` : "No limit"}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}