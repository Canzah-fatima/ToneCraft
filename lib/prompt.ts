import { PLATFORM_RULES, Platform } from "./platformRules";

interface CompilePromptArgs {
  productName: string;
  productDescription: string;
  platform: Platform;
  tone: string;
}

/**
 * The "Master Instruction Template" — this is the locked, hidden structural
 * prompt. The end user only ever supplies raw facts (product name,
 * description, platform, tone); this function is the sole gatekeeper that
 * merges those facts into the compiled instruction sent to the model, and
 * appends the platform-specific constraints (length limits, hashtag rules).
 */
export function compileMasterPrompt({
  productName,
  productDescription,
  platform,
  tone,
}: CompilePromptArgs): string {
  const rule = PLATFORM_RULES[platform];
  const lengthClause = rule.maxChars
    ? `Hard limit: the "body" field must not exceed ${rule.maxChars} characters, hashtags included.`
    : "No strict character limit, but keep it scannable.";

  return `You are a professional marketing copywriter compiling copy for a single platform.

Product name: ${productName}
Product description: ${productDescription}
Target platform: ${rule.label}
Requested tone: ${tone}

Platform guidance: ${rule.guidance}
${lengthClause}
Hashtags required: ${rule.requiresHashtags ? "yes" : "no"}

Respond with ONLY a JSON object matching this exact shape, no prose before or after:
{
  "headline": string,
  "body": string,
  "hashtags": string[]
}`;
}
