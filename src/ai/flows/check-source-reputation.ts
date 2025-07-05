'use server';
/**
 * @fileOverview A source reputation analysis AI agent.
 *
 * - checkSourceReputation - A function that handles the source reputation analysis process.
 * - CheckSourceReputationInput - The input type for the checkSourceReputation function.
 * - CheckSourceReputationOutput - The return type for the checkSourceReputation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CheckSourceReputationInputSchema = z.object({
  url: z.string().url().describe('The URL of the source to analyze.'),
});
export type CheckSourceReputationInput = z.infer<typeof CheckSourceReputationInputSchema>;

const CheckSourceReputationOutputSchema = z.object({
  reputationScore: z.number().min(0).max(1).describe('A score between 0 and 1 indicating the trustworthiness of the source. Lower scores indicate lower trust.'),
  summary: z.string().describe('A summary of the source\'s reputation, including its history, ownership, and any notable controversies.'),
  knownBiases: z.string().describe('An analysis of any known political or ideological biases of the source.'),
});
export type CheckSourceReputationOutput = z.infer<typeof CheckSourceReputationOutputSchema>;

export async function checkSourceReputation(input: CheckSourceReputationInput): Promise<CheckSourceReputationOutput> {
  return checkSourceReputationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'checkSourceReputationPrompt',
  input: {schema: CheckSourceReputationInputSchema},
  output: {schema: CheckSourceReputationOutputSchema},
  prompt: `You are an expert media analyst responsible for maintaining a Source Trust Index. Your task is to analyze the reputation of the source from the following URL.

URL: {{{url}}}

Based on your existing knowledge about online domains and news outlets, provide a reputation score, a summary of the source, and an analysis of its known biases. This score contributes to our Source Trust Index and should be between 0 (highly untrustworthy) and 1 (highly trustworthy).

Output in JSON format.
`,
});

const checkSourceReputationFlow = ai.defineFlow(
  {
    name: 'checkSourceReputationFlow',
    inputSchema: CheckSourceReputationInputSchema,
    outputSchema: CheckSourceReputationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
