export type Platform = "LinkedIn" | "Instagram" | "Email" | "Twitter/X";

export interface PlatformRule {
  label: Platform;
  maxChars: number | null;
  requiresHashtags: boolean;
  guidance: string;
}

export const PLATFORM_RULES: Record<Platform, PlatformRule> = {
  LinkedIn: {
    label: "LinkedIn",
    maxChars: 3000,
    requiresHashtags: false,
    guidance:
      "Professional register. Lead with the business outcome or insight, not the feature. 2-4 short paragraphs, no more than one emoji.",
  },
  Instagram: {
    label: "Instagram",
    maxChars: 2200,
    requiresHashtags: true,
    guidance:
      "Visual, punchy, conversational. Short lines, line breaks for scannability. Include 5-8 relevant hashtags separated from the body.",
  },
  Email: {
    label: "Email",
    maxChars: null,
    requiresHashtags: false,
    guidance:
      "Direct-response structure: a subject-worthy headline, a clear single call to action, no hashtags, no emoji unless the tone explicitly calls for it.",
  },
  "Twitter/X": {
    label: "Twitter/X",
    maxChars: 280,
    requiresHashtags: false,
    guidance:
      "Extremely tight. One idea per post. Hard cap of 280 characters for the body including any hashtags. No filler words.",
  },
};

export const PLATFORMS = Object.keys(PLATFORM_RULES) as Platform[];
