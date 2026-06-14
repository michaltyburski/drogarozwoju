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
    return 'Pierwszy krok nie musi być wielki. Wystarczy zarezerwować rozmowę i sprawdzić, czy to dobry moment na zmianę.';
  }
}
