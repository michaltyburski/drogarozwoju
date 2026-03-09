'use server';

import { isAiConfigured } from '@/ai/genkit';
import { generateMotivationalSnippet } from '@/ai/flows/generate-motivational-snippet';

export async function getMotivationalSnippet(): Promise<string> {
  try {
    const result = await generateMotivationalSnippet({});
    return result.snippet;
  } catch (error) {
    if (isAiConfigured) {
      console.error('Error generating motivational snippet:', error);
    }

    // Provide a graceful fallback snippet in case of an error
    return 'Zacznij swoją podróż ku lepszemu jutru już dziś.';
  }
}
