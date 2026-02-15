'use server';
/**
 * @fileOverview A Genkit flow to generate subtle and motivational snippets in Polish,
 *               tailored to themes of personal growth and professionalism.
 *
 * - generateMotivationalSnippet - A function that handles the motivational snippet generation process.
 * - GenerateMotivationalSnippetInput - The input type for the generateMotivationalSnippet function.
 * - GenerateMotivationalSnippetOutput - The return type for the generateMotivationalSnippet function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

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
  return generateMotivationalSnippetFlow(input);
}

/**
 * Defines the Genkit prompt for generating motivational snippets.
 * It instructs the LLM to create a short, subtle, and inspiring quote in Polish,
 * promoting personal growth and professionalism, without aggressive sales language.
 */
const motivationalSnippetPrompt = ai.definePrompt({
  name: 'motivationalSnippetPrompt',
  input: {schema: GenerateMotivationalSnippetInputSchema},
  output: {schema: GenerateMotivationalSnippetOutputSchema},
  prompt: `Jesteś ekspertem w motywowaniu i rozwoju osobistym. Twoim zadaniem jest stworzenie krótkiego, subtelnego i inspirującego cytatu motywacyjnego w języku polskim, który promuje rozwój osobisty i profesjonalizm. Cytat powinien być zwięzły i zachęcający do działania, ale bez używania zbyt agresywnego języka sprzedażowego.

Wygeneruj odpowiedź w formacie JSON zgodnym ze schematem wyjściowym.`,
});

/**
 * Defines the Genkit flow for generating motivational snippets.
 * This flow takes no direct input and uses the 'motivationalSnippetPrompt' to generate the text.
 */
const generateMotivationalSnippetFlow = ai.defineFlow(
  {
    name: 'generateMotivationalSnippetFlow',
    inputSchema: GenerateMotivationalSnippetInputSchema,
    outputSchema: GenerateMotivationalSnippetOutputSchema,
  },
  async input => {
    const {output} = await motivationalSnippetPrompt(input);
    return output!;
  }
);
