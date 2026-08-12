========================================================================
                               TONECRAFT
========================================================================

An AI copy studio that compiles raw product briefs into platform-tailored,
high-converting marketing copy.

------------------------------------------------------------------------
1. TECH STACK
------------------------------------------------------------------------

* Framework: Next.js (App Router) + TypeScript
* Styling: Tailwind CSS (Obsidian dark theme, high-contrast text, violet accents)
* Motion: Framer Motion (dropdowns, accordions, active state transitions)
* Icons: lucide-react
* LLM Calls: Gemini API (@google/genai), dynamic model switching 
  (gemini-2.5-flash & gemini-2.5-pro), JSON mode
* Structured Output Validation: zod
* Retry / Resilience: Exponential backoff + jitter (lib/retry.ts)

Gemini was chosen over OpenAI because its free tier is generous enough 
to run this studio without a paid API key or required credit card.

------------------------------------------------------------------------
2. ARCHITECTURE
------------------------------------------------------------------------

* lib/prompt.ts 
  Master instruction compiler. Isolates raw user inputs into structured 
  system templates before sending requests to the LLM.

* lib/platformRules.ts 
  Defines channel constraints, character limits, and voice guidance for 
  LinkedIn, Instagram, Email, and Twitter/X.

* lib/tones.ts 
  Preset tone definitions mapped into selector options.

* lib/schema.ts 
  Zod schemas (GenerateRequestSchema & MarketingCopySchema) ensuring strict 
  runtime validation for both incoming requests and model responses.

* lib/retry.ts 
  Exponential backoff helper (withRetry) to handle transient rate limits 
  and network retries gracefully.

* app/api/generate/route.ts 
  Backend endpoint. Validates payload schemas, executes dynamic Gemini model 
  requests with system instructions, handles retry logic, and verifies 
  JSON response shapes.

* components/Header.tsx 
  Navigation bar with live engine status pulse, studio branding, and an 
  in-navbar model switcher (gemini-2.5-flash / gemini-2.5-pro).

* components/PlatformSelector.tsx 
  Interactive target channel selector cards with active checkmarks and 
  character cap badges.

* components/ToneSelector.tsx 
  Styled dropdown selector supporting preset tone options and instant custom 
  input text fields.

* components/SliderField.tsx 
  Hyperparameter controls (Temperature & Top P) with monospace value badges 
  and violet progress fills.

* components/ui/Button.tsx 
  High-contrast tactile action button with top highlight borders, hover glow 
  effects, and loading indicators.

* components/OutputPanel.tsx 
  Writing canvas displaying copy outputs, character count meters, visible 
  error diagnostics, and clipboard actions.

------------------------------------------------------------------------
3. SETUP
------------------------------------------------------------------------

1. Install dependencies:
   $ npm install

2. Configure environment variables:
   $ cp .env.example .env.local

   Add your Gemini API key inside .env.local:
   GEMINI_API_KEY=your_gemini_api_key_here

   (Obtain a free key at https://aistudio.google.com/apikey -- no billing required)

3. Run development server:
   $ npm run dev

4. Open http://localhost:3000 in your browser.

------------------------------------------------------------------------
4. DESIGN SYSTEM & UX NOTES
------------------------------------------------------------------------

* Obsidian Dark Palette: Built on a deep canvas (#09090b) with elevated surface 
  cards (#0c0c0e) and high-contrast border outlines (#27272a).
* High-Contrast Typography: Pure white (#ffffff) headings and bright slate body 
  text ensuring maximum legibility across screen sizes and light conditions.
* Neon Accents: High-saturation violet (#7c3aed) reserved strictly for active 
  selections, progress fills, and primary action buttons, alongside an emerald 
  online status pulse.
* Inspectable AI Prompting: Includes a collapsible system prompt drawer at the 
  bottom of the configuration panel, allowing users to inspect compiled 
  instructions before and during generation.

------------------------------------------------------------------------
5. NOT YET BUILT
------------------------------------------------------------------------

* Bulk Batching: CSV import -> batch generation pipeline -> polling interface 
  for bulk asset creation.
* Saved Preset Templates: Local storage caching for custom tone presets and 
  brand personas.