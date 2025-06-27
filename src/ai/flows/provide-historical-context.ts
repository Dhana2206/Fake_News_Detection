'use server';
/**
 * @fileOverview An AI agent for providing historical context on a given topic.
 *
 * - provideHistoricalContext - A function that handles the historical context generation.
 * - ProvideHistoricalContextInput - The input type for the provideHistoricalContext function.
 * - ProvideHistoricalContextOutput - The return type for the provideHistoricalContext function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideHistoricalContextInputSchema = z.object({
  topic: z.string().describe('The topic to get historical context for.'),
});
export type ProvideHistoricalContextInput = z.infer<typeof ProvideHistoricalContextInputSchema>;

const ProvideHistoricalContextOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the historical context of the topic.'),
  keyEvents: z.array(z.object({
    year: z.string().describe('The year or date of the key event.'),
    event: z.string().describe('A description of the key historical event.'),
  })).describe('A timeline of key events related to the topic.'),
});
export type ProvideHistoricalContextOutput = z.infer<typeof ProvideHistoricalContextOutputSchema>;

export async function provideHistoricalContext(input: ProvideHistoricalContextInput): Promise<ProvideHistoricalContextOutput> {
  return provideHistoricalContextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideHistoricalContextPrompt',
  input: {schema: ProvideHistoricalContextInputSchema},
  output: {schema: ProvideHistoricalContextOutputSchema},
  prompt: `You are a historian and expert researcher. A user wants to understand the historical context of a specific topic to better evaluate information they encounter.

Topic: {{{topic}}}

Please provide a concise summary of the topic's history and a timeline of key events. The summary should give the user a foundational understanding, and the key events should highlight major milestones.

Output in JSON format.
`,
});

const provideHistoricalContextFlow = ai.defineFlow(
  {
    name: 'provideHistoricalContextFlow',
    inputSchema: ProvideHistoricalContextInputSchema,
    outputSchema: ProvideHistoricalContextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
