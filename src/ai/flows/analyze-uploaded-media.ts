'use server';

/**
 * @fileOverview Flow for analyzing uploaded media to detect deepfakes.
 *
 * - analyzeUploadedMedia - Analyzes uploaded media for deepfake characteristics.
 * - AnalyzeUploadedMediaInput - The input type for analyzeUploadedMedia.
 * - AnalyzeUploadedMediaOutput - The output type for analyzeUploadedMedia.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUploadedMediaInputSchema = z.object({
  mediaDataUri: z
    .string()
    .describe(
      "The image or video to analyze, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeUploadedMediaInput = z.infer<typeof AnalyzeUploadedMediaInputSchema>;

const AnalyzeUploadedMediaOutputSchema = z.object({
  isDeepfake: z.boolean().describe('The likelihood that the media is a deepfake.'),
  confidence: z
    .number()
    .describe('A confidence score (0-1) representing the certainty of the deepfake analysis.'),
  report: z.string().describe('A detailed report of the deepfake analysis.'),
});
export type AnalyzeUploadedMediaOutput = z.infer<typeof AnalyzeUploadedMediaOutputSchema>;

export async function analyzeUploadedMedia(
  input: AnalyzeUploadedMediaInput
): Promise<AnalyzeUploadedMediaOutput> {
  return analyzeUploadedMediaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeUploadedMediaPrompt',
  input: {schema: AnalyzeUploadedMediaInputSchema},
  output: {schema: AnalyzeUploadedMediaOutputSchema},
  prompt: `You are an expert in deepfake detection. Analyze the provided media and determine the likelihood that it is a deepfake.\n\nMedia: {{media url=mediaDataUri}}\n\nConsider factors such as facial anomalies, unnatural movements, inconsistencies in lighting, and source credibility. Provide a detailed report explaining your analysis and a confidence score (0-1) indicating the certainty of your assessment.`,
});

const analyzeUploadedMediaFlow = ai.defineFlow(
  {
    name: 'analyzeUploadedMediaFlow',
    inputSchema: AnalyzeUploadedMediaInputSchema,
    outputSchema: AnalyzeUploadedMediaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
