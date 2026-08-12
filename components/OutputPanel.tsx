"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Copy, Check, RefreshCw, AlertCircle } from "lucide-react";
import { MarketingCopy } from "@/lib/schema";
import { PLATFORM_RULES, Platform } from "@/lib/platformRules";
import Button from "@/components/ui/Button";

interface OutputPanelProps {
  copy: MarketingCopy | null;
  platform: Platform;
  tone: string;
  loading: boolean;
  error: string | null;
  onRegenerate: () => void;
}

export default function OutputPanel({
  copy,
  platform,
  tone,
  loading,
  error,
  onRegenerate,
}: OutputPanelProps) {
  const [copied, setCopied] = useState(false);
  const rule = PLATFORM_RULES[platform];

  // Calculate body character count
  const hashtagsText = copy?.hashtags ? copy.hashtags.map((h) => `#${h}`).join(" ") : "";
  const charCount = copy ? copy.body.length + hashtagsText.length : 0;

  const asText = (c: MarketingCopy) =>
    [c.headline, c.body, (c.hashtags || []).map((h) => `#${h}`).join(" ")].filter(Boolean).join("\n\n");

  const handleCopy = async () => {
    if (!copy) return;
    await navigator.clipboard.writeText(asText(copy));
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl min-h-[420px] sm:min-h-[520px] flex flex-col overflow-hidden w-full">
      {/* Responsive Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-zinc-800 bg-zinc-950/80">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-violet-300 bg-violet-950/80 border border-violet-700/60 rounded-full px-2.5 sm:px-3 py-1">
            {platform}
          </span>
          {tone && (
            <span className="text-xs text-zinc-300 bg-zinc-800 border border-zinc-700 rounded-full px-2.5 sm:px-3 py-1 font-medium truncate max-w-[150px] sm:max-w-none">
              {tone}
            </span>
          )}
        </div>

        {copy && !loading && (
          <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-800/80">
            {/* Character Meter */}
            <span className="text-[11px] font-mono text-zinc-400">
              {charCount} {rule.maxChars ? `/ ${rule.maxChars}` : "chars"}
            </span>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={onRegenerate} className="text-zinc-400 hover:text-white px-2.5 sm:px-3">
                <RefreshCw className="w-3.5 h-3.5 mr-1" strokeWidth={2} />
                <span className="text-xs">Regenerate</span>
              </Button>

              <Button size="sm" onClick={handleCopy} className="bg-violet-600 hover:bg-violet-500 text-white font-semibold px-3 sm:px-4">
                {copied ? <Check className="w-3.5 h-3.5 mr-1 text-emerald-300" strokeWidth={2.5} /> : <Copy className="w-3.5 h-3.5 mr-1" strokeWidth={2} />}
                <span className="text-xs">{copied ? "Copied" : "Copy"}</span>
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Main Viewport */}
      <div className="flex-1 p-5 sm:p-8 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {loading && (
            <div className="flex flex-col gap-4 max-w-md mx-auto w-full">
              <div className="h-6 sm:h-7 w-3/4 rounded-lg bg-zinc-800 animate-pulse" />
              <div className="h-3.5 sm:h-4 w-full rounded bg-zinc-800/60 animate-pulse" />
              <div className="h-3.5 sm:h-4 w-5/6 rounded bg-zinc-800/60 animate-pulse" />
            </div>
          )}

          {!loading && error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center text-center p-4 sm:p-6 gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-red-950/80 text-red-400 border border-red-800 flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-red-200">Generation Error</h4>
              <p className="text-xs text-zinc-400 max-w-sm bg-zinc-950 p-3 rounded-xl border border-zinc-800 font-mono break-words w-full">
                {error}
              </p>
            </motion.div>
          )}

          {!loading && !copy && !error && (
            <div className="flex flex-col items-center justify-center text-center gap-3 py-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center text-white font-black text-lg shadow-md shadow-violet-600/30 border-t border-violet-400/30 shrink-0">
                T
              </div>
              <h3 className="text-base font-bold text-white">Ready to Transform</h3>
              <p className="text-xs text-zinc-400 max-w-xs leading-relaxed px-2">
                Provide your seed facts on the left panel to compile high-contrast marketing copy.
              </p>
            </div>
          )}

          {!loading && !error && copy && (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-4 sm:gap-6">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">{copy.headline}</h2>
              <p className="text-xs sm:text-sm leading-relaxed text-zinc-200 whitespace-pre-wrap">{copy.body}</p>
              {copy.hashtags && copy.hashtags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-2">
                  {copy.hashtags.map((h) => (
                    <span key={h} className="text-[11px] sm:text-xs font-semibold text-violet-300 bg-violet-950/80 border border-violet-700/60 rounded-md px-2 sm:px-2.5 py-0.5 sm:py-1">
                      #{h}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}