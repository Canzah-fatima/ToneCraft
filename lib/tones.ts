export interface ToneOption {
  id: string;
  label: string;
}

export const TONE_OPTIONS: ToneOption[] = [
  { id: "professional", label: "Professional" },
  { id: "friendly-warm", label: "Friendly & Warm" },
  { id: "confident", label: "Confident" },
  { id: "persuasive", label: "Persuasive" },
  { id: "empathetic", label: "Empathetic" },
  { id: "witty-sharp", label: "Witty & Sharp" },
  { id: "bold-direct", label: "Bold & Direct" },
  { id: "luxury", label: "Luxury" },
  { id: "technical", label: "Technical" },
  { id: "inspirational", label: "Inspirational" },
  { id: "authoritative", label: "Authoritative" },
  { id: "casual", label: "Casual" },
  { id: "academic-formal", label: "Academic Formal" },
  { id: "urgent", label: "Urgent" },
];

export const CUSTOM_TONE_ID = "custom";
