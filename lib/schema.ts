import { z } from "zod";

// Mirrors the "Define the Pydantic Models" step from the brief: a strict
// output schema the model's JSON response is validated against before it
// ever reaches the UI.
export const MarketingCopySchema = z.object({
  headline: z.string().min(1),
  body: z.string().min(1),
  hashtags: z.array(z.string()).default([]),
});

export type MarketingCopy = z.infer<typeof MarketingCopySchema>;

export const GenerateRequestSchema = z.object({
  productName: z.string().min(1, "Product name is required"),
  productDescription: z.string().min(1, "Product description is required"),
  platform: z.enum(["LinkedIn", "Instagram", "Email", "Twitter/X"]),
  tone: z.string().min(1, "Tone is required"),
  temperature: z.number().min(0).max(2),
  topP: z.number().min(0).max(1),
});

export type GenerateRequest = z.infer<typeof GenerateRequestSchema>;
