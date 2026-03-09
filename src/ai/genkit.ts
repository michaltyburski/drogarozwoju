import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

const googleApiKey = process.env.GOOGLE_API_KEY ?? process.env.GEMINI_API_KEY;

export const isAiConfigured = Boolean(googleApiKey);

let aiInstance: ReturnType<typeof genkit> | null = null;

export function getAi() {
  if (!isAiConfigured) {
    return null;
  }

  if (!aiInstance) {
    aiInstance = genkit({
      plugins: [googleAI()],
      model: 'googleai/gemini-2.5-flash',
    });
  }

  return aiInstance;
}
