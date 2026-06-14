'use server';
/**
 * @fileOverview A Genkit flow to generate subtle and motivational snippets in Polish,
 *               tailored to themes of personal growth and professionalism.
 *
 * - generateMotivationalSnippet - A function that handles the motivational snippet generation process.
 * - GenerateMotivationalSnippetInput - The input type for the generateMotivationalSnippet function.
 * - GenerateMotivationalSnippetOutput - The return type for the generateMotivationalSnippet function.
 */

import { getAi, isAiConfigured } from '@/ai/genkit';
import { z } from 'genkit';

/**
 * Represents the input for the motivational snippet generation flow.
 * Currently, no specific input parameters are required as themes are predefined within the prompt.
 */
const GenerateMotivationalSnippetInputSchema = z.object({});
export type GenerateMotivationalSnippetInput = z.infer<typeof GenerateMotivationalSnippetInputSchema>;

/**
 * Represents the output of the motivational snippet generation flow.
 * Contains a single field 'snippet' which holds the generated motivational text.
 */
const GenerateMotivationalSnippetOutputSchema = z.object({
  snippet: z.string().describe('A subtle and motivational snippet related to personal growth and professionalism in Polish.'),
});
export type GenerateMotivationalSnippetOutput = z.infer<typeof GenerateMotivationalSnippetOutputSchema>;

const FALLBACK_SNIPPET =
  'Pierwszy krok nie musi być wielki. Wystarczy zarezerwować rozmowę i sprawdzić, czy to dobry moment na zmianę.';

let generateMotivationalSnippetFlow:
  | ((
      input: GenerateMotivationalSnippetInput
    ) => Promise<GenerateMotivationalSnippetOutput>)
  | null = null;

function getGenerateMotivationalSnippetFlow() {
  if (generateMotivationalSnippetFlow) {
    return generateMotivationalSnippetFlow;
  }

  const ai = getAi();

  if (!ai) {
    return null;
  }

  const motivationalSnippetPrompt = ai.definePrompt({
    name: 'motivationalSnippetPrompt',
    input: { schema: GenerateMotivationalSnippetInputSchema },
    output: { schema: GenerateMotivationalSnippetOutputSchema },
    prompt: `Stwórz krótki, spokojny cytat w języku polskim do sekcji umawiania konsultacji coachingowej. Styl ma być neutralny, uważny i skoncentrowany na kliencie. Unikaj sloganów, obietnic szybkiej zmiany, słów typu "sukces", "lepsze jutro", "podróż" i agresywnego języka sprzedażowego. Cytat powinien zapraszać do zatrzymania się, odzyskania jasności i zrobienia następnego kroku.

Wygeneruj odpowiedź w formacie JSON zgodnym ze schematem wyjściowym.`,
  });

  generateMotivationalSnippetFlow = ai.defineFlow(
    {
      name: 'generateMotivationalSnippetFlow',
      inputSchema: GenerateMotivationalSnippetInputSchema,
      outputSchema: GenerateMotivationalSnippetOutputSchema,
    },
    async (input) => {
      const { output } = await motivationalSnippetPrompt(input);
      return output!;
    }
  );

  return generateMotivationalSnippetFlow;
}

/**
 * Generates a subtle and motivational snippet in Polish, focusing on themes of personal growth and professionalism.
 * This function wraps the Genkit flow for external calls.
 *
 * @param input - An empty object, as no specific input is currently required.
 * @returns A Promise that resolves to an object containing the generated motivational snippet.
 */
export async function generateMotivationalSnippet(
  input: GenerateMotivationalSnippetInput
): Promise<GenerateMotivationalSnippetOutput> {
  if (!isAiConfigured) {
    return { snippet: FALLBACK_SNIPPET };
  }

  const flow = getGenerateMotivationalSnippetFlow();

  if (!flow) {
    return { snippet: FALLBACK_SNIPPET };
  }

  return flow(input);
}
