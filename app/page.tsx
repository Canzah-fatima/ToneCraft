"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Package, FileText, Code2, Thermometer, Target } from "lucide-react";
import Header, { GeminiModel } from "@/components/Header";
import PlatformSelector from "@/components/PlatformSelector";
import ToneSelector from "@/components/ToneSelector";
import SliderField from "@/components/SliderField";
import OutputPanel from "@/components/OutputPanel";
import Button from "@/components/ui/Button";
import { compileMasterPrompt } from "@/lib/prompt";
import { MarketingCopy } from "@/lib/schema";
import { Platform } from "@/lib/platformRules";

export default function Home() {
  const [selectedModel, setSelectedModel] = useState<GeminiModel>("gemini-2.0-flash");
  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [platform, setPlatform] = useState<Platform>("LinkedIn");
  const [tone, setTone] = useState("Professional");
  const [temperature, setTemperature] = useState(0.7);
  const [topP, setTopP] = useState(0.9);

  const [copy, setCopy] = useState<MarketingCopy | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  const compiledPrompt = useMemo(
    () =>
      compileMasterPrompt({
        productName: productName || "{Product_Name}",
        productDescription: productDescription || "{Product_Description}",
        platform,
        tone: tone || "{Tone}",
      }),
    [productName, productDescription, platform, tone]
  );

  const canSubmit = Boolean(productName.trim() && productDescription.trim() && tone.trim());

  const handleGenerate = async () => {
    if (!productName.trim() || !productDescription.trim() || !tone.trim()) {
      setError("Please enter a Product Name, Product Description, and Tone before compiling.");
      return;
    }

    setLoading(true);
    setError(null);
    setCopy(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: selectedModel,
          productName: productName.trim(),
          productDescription: productDescription.trim(),
          platform,
          tone: tone.trim(),
          temperature,
          topP,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || (data.details ? JSON.stringify(data.details) : "Server returned an error."));
      }

      if (!data.copy) {
        throw new Error("Response was received but 'copy' data structure was missing.");
      }

      setCopy(data.copy);
    } catch (err) {
      console.error("[Client Error]:", err);
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans antialiased">
      {/* Subtle top glow line */}
      <div className="fixed top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent opacity-50" />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <Header selectedModel={selectedModel} onModelChange={setSelectedModel} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form Controls */}
          <section className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl flex flex-col gap-6">
            <div className="border-b border-zinc-800 pb-4">
              <h1 className="text-lg font-bold text-white tracking-tight">Configure your copy</h1>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                Set product details, target platform, and tone parameters.
              </p>
            </div>

            {/* Product Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="productName" className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-violet-400" strokeWidth={2.2} />
                Product name
              </label>
              <input
                id="productName"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="e.g. Aurora Standing Desk"
                className="w-full bg-[#0c0c0e] border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-medium"
              />
            </div>

            {/* Product Description */}
            <div className="flex flex-col gap-2">
              <label htmlFor="productDescription" className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-violet-400" strokeWidth={2.2} />
                Product description
              </label>
              <textarea
                id="productDescription"
                value={productDescription}
                onChange={(e) => setProductDescription(e.target.value)}
                rows={4}
                placeholder="Features, materials, price, audience — raw facts."
                className="w-full bg-[#0c0c0e] border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all resize-none leading-relaxed font-medium"
              />
            </div>

            {/* Selectors */}
            <PlatformSelector value={platform} onChange={setPlatform} />
            <ToneSelector value={tone} onChange={setTone} />

            {/* Hyperparameters */}
            <div className="flex flex-col gap-3 pt-1">
              <SliderField
                icon={Thermometer}
                label="Temperature"
                value={temperature}
                min={0}
                max={2}
                step={0.05}
                helper="Controls creativity and output variation."
                onChange={setTemperature}
              />
              <SliderField
                icon={Target}
                label="Top P"
                value={topP}
                min={0}
                max={1}
                step={0.05}
                helper="Controls vocabulary diversity."
                onChange={setTopP}
              />
            </div>

            {/* Action CTA Button */}
            <Button
              variant="primary"
              size="lg"
              disabled={!canSubmit || loading}
              onClick={handleGenerate}
              className="w-full text-sm font-bold tracking-wide transition-all cursor-pointer"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2.5 text-white">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Compiling Copy...</span>
                </span>
              ) : (
                <span className="flex items-center justify-center font-bold text-white tracking-wide">
                  Compile Copy
                </span>
              )}
            </Button>

            {/* Prompt Drawer */}
            <div className="border-t border-zinc-800 pt-3">
              <button
                type="button"
                onClick={() => setShowPrompt((s) => !s)}
                className="w-full flex items-center justify-between text-xs font-semibold text-zinc-400 hover:text-white transition-colors py-1 cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-violet-400" />
                  View Compiled System Prompt
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${
                    showPrompt ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {showPrompt && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <pre className="mt-2 text-[11px] font-mono leading-relaxed text-zinc-300 bg-[#0c0c0e] rounded-xl p-3.5 border border-zinc-800 whitespace-pre-wrap max-h-48 overflow-y-auto">
                      {compiledPrompt}
                    </pre>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

          {/* Right Column: Output Canvas */}
          <section className="lg:col-span-7 sticky top-8">
            <OutputPanel
              copy={copy}
              platform={platform}
              tone={tone}
              loading={loading}
              error={error}
              onRegenerate={handleGenerate}
            />
          </section>
        </div>
      </main>
    </div>
  );
}