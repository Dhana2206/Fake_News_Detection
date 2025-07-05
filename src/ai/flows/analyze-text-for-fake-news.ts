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
import { factCheckTool } from '@/ai/tools/fact-check-tool';

const AnalyzeTextForFakeNewsInputSchema = z.object({
  text: z.string().describe('The text content to analyze for fake news.'),
  language: z.string().optional().default('English').describe('The language for the analysis and output.'),
});
export type AnalyzeTextForFakeNewsInput = z.infer<typeof AnalyzeTextForFakeNewsInputSchema>;

const FactCheckResultSchema = z.object({
    claim: z.string().describe('The specific claim that was fact-checked.'),
    source: z.string().describe('The source of the fact-check.'),
    rating: z.string().describe('The rating given by the source (e.g., "True", "False").'),
    summary: z.string().describe('A summary of the fact-check findings.'),
    url: z.string().url().describe('A link to the full fact-check article.'),
});

const AnalyzeTextForFakeNewsOutputSchema = z.object({
  trustScore: z.number().describe('A score between 0 and 1 indicating the likelihood of the text being genuine news.  Lower scores indicate a higher likelihood of fake news.'),
  analysis: z.string().describe('A detailed analysis of the text, highlighting potential red flags and sources of concern.'),
  factChecks: z.array(FactCheckResultSchema).optional().describe('A list of fact-checks for specific verifiable claims found in the text.'),
});
export type AnalyzeTextForFakeNewsOutput = z.infer<typeof AnalyzeTextForFakeNewsOutputSchema>;

export async function analyzeTextForFakeNews(input: AnalyzeTextForFakeNewsInput): Promise<AnalyzeTextForFakeNewsOutput> {
  return analyzeTextForFakeNewsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeTextForFakeNewsPrompt',
  input: {schema: AnalyzeTextForFakeNewsInputSchema},
  output: {schema: AnalyzeTextForFakeNewsOutputSchema},
  tools: [factCheckTool],
  prompt: `You are an expert in identifying fake news and misinformation. Analyze the following text and provide a trust score and detailed analysis.

Text: {{{text}}}

Your entire analysis and output, including the 'analysis' field and all fields within 'factChecks', must be in {{{language}}}.

First, identify any specific, verifiable claims within the text. For each distinct claim, you must use the 'factCheck' tool to verify it.

After using the tool, provide your overall analysis. Consider the source credibility, linguistic patterns, factual accuracy, and any potential red flags. Provide a trust score between 0 and 1 (0 being highly likely fake news, 1 being highly likely genuine news) and a detailed explanation for your reasoning in the 'analysis' field.

Finally, compile the results from your use of the 'factCheck' tool into the 'factChecks' array. Each item in the array should correspond to one tool call.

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
