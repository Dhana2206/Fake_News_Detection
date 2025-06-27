'use server';
/**
 * @fileOverview A fake news analysis AI agent.
 *
 * - analyzeTextForFakeNews - A function that handles the fake news analysis process.
 * - AnalyzeTextForFakeNewsInput - The input type for the analyzeTextForFakeNews function.
 * - AnalyzeTextForFakeNewsOutput - The return type for the analyzeTextForFakeNews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeTextForFakeNewsInputSchema = z.object({
  text: z.string().describe('The text content to analyze for fake news.'),
});
export type AnalyzeTextForFakeNewsInput = z.infer<typeof AnalyzeTextForFakeNewsInputSchema>;

const AnalyzeTextForFakeNewsOutputSchema = z.object({
  trustScore: z.number().describe('A score between 0 and 1 indicating the likelihood of the text being genuine news.  Lower scores indicate a higher likelihood of fake news.'),
  analysis: z.string().describe('A detailed analysis of the text, highlighting potential red flags and sources of concern.'),
});
export type AnalyzeTextForFakeNewsOutput = z.infer<typeof AnalyzeTextForFakeNewsOutputSchema>;

export async function analyzeTextForFakeNews(input: AnalyzeTextForFakeNewsInput): Promise<AnalyzeTextForFakeNewsOutput> {
  return analyzeTextForFakeNewsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeTextForFakeNewsPrompt',
  input: {schema: AnalyzeTextForFakeNewsInputSchema},
  output: {schema: AnalyzeTextForFakeNewsOutputSchema},
  prompt: `You are an expert in identifying fake news and misinformation. Analyze the following text and provide a trust score and detailed analysis.

Text: {{{text}}}

Consider the source credibility, linguistic patterns, factual accuracy, and any potential red flags. Provide a trust score between 0 and 1 (0 being highly likely fake news, 1 being highly likely genuine news) and a detailed explanation of your analysis.

Output in JSON format.
`,
});

const analyzeTextForFakeNewsFlow = ai.defineFlow(
  {
    name: 'analyzeTextForFakeNewsFlow',
    inputSchema: AnalyzeTextForFakeNewsInputSchema,
    outputSchema: AnalyzeTextForFakeNewsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
