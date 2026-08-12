"use client";

import { Github, ExternalLink } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full bg-[#0c0c0e] border border-zinc-800 rounded-2xl px-4 sm:px-6 py-3.5 mb-6 sm:mb-8 shadow-xl flex items-center justify-between transition-all">
      {/* Brand Identity */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center text-white font-black text-base sm:text-lg shadow-md shadow-violet-600/30 border-t border-violet-400/30 shrink-0">
          T
        </div>

        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="font-extrabold text-sm sm:text-base text-white tracking-tight">
              ToneCraft
            </span>
            <span className="inline-flex items-center text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-1.5 sm:px-2 py-0.5 rounded-md bg-violet-950/80 text-violet-300 border border-violet-800/80">
              Studio
            </span>
          </div>
          <p className="text-[10px] sm:text-xs text-zinc-400 font-medium line-clamp-1">
            AI Marketing & Tone Transformer
          </p>
        </div>
      </div>

      {/* Status Badge & Documentation Link */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <div className="flex items-center gap-1.5 sm:gap-2 bg-zinc-950 border border-zinc-800 rounded-xl px-2.5 sm:px-3 py-1.5 shadow-inner">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </div>
          <span className="text-[10px] sm:text-xs font-semibold text-emerald-400">
            Active
          </span>
        </div>

        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl px-2.5 sm:px-3 py-1.5 transition-all"
        >
          <Github className="w-3.5 h-3.5 text-zinc-400" />
          <span className="hidden sm:inline">Docs</span>
          <ExternalLink className="w-3 h-3 text-zinc-500" />
        </a>
      </div>
    </header>
  );
}