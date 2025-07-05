'use server';
/**
 * @fileOverview An AI agent for scanning and analyzing trending social media posts.
 *
 * - scanSocialMedia - A function that returns a list of trending posts with a brief analysis.
 * - ScanSocialMediaInput - The input type for the scanSocialMedia function.
 * - ScanSocialMediaOutput - The return type for the scanSocialMedia function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { faker } from '@faker-js/faker';

const ScanSocialMediaInputSchema = z.object({
  topic: z.string().describe('The topic to search for trending posts.'),
});
export type ScanSocialMediaInput = z.infer<typeof ScanSocialMediaInputSchema>;

const PostSchema = z.object({
  author: z.string().describe('The name of the post author.'),
  username: z.string().describe('The username or handle of the author.'),
  content: z.string().describe('The content of the social media post.'),
  source: z.enum(['Twitter/X', 'Facebook', 'Telegram']).describe('The social media platform.'),
  url: z.string().url().describe('The URL of the original post.'),
  trustScore: z.number().min(0).max(1).describe('A trust score for the post content, from 0 to 1.'),
  analysis: z.string().describe('A brief analysis of potential bias or misinformation flags.'),
  avatarUrl: z.string().url().optional().describe("URL for the author's avatar."),
});

const ScanSocialMediaOutputSchema = z.object({
  posts: z.array(PostSchema).describe('A list of trending social media posts related to the topic.'),
});
export type ScanSocialMediaOutput = z.infer<typeof ScanSocialMediaOutputSchema>;

// This is a mock function that uses faker to generate fake social media posts.
// In a real application, you would replace this with a call to a real social media API
// and then run the content through analysis flows.
async function getMockSocialPosts(topic: string, count: number) {
  const posts = [];
  const sources: ('Twitter/X' | 'Facebook' | 'Telegram')[] = ['Twitter/X', 'Facebook', 'Telegram'];
  for (let i = 0; i < count; i++) {
    const author = faker.person.fullName();
    posts.push({
      author,
      username: `@${faker.internet.userName({ firstName: author.split(' ')[0] }).toLowerCase()}`,
      content: `${faker.lorem.sentence({ min: 10, max: 30 })} #${topic.replace(/\s/g, '')} #${faker.lorem.word()}`,
      source: faker.helpers.arrayElement(sources),
      url: faker.internet.url(),
      trustScore: faker.number.float({ min: 0.1, max: 1, precision: 0.01 }),
      analysis: faker.lorem.sentence(),
      avatarUrl: `https://placehold.co/100x100.png`,
    });
  }
  return { posts };
}


export async function scanSocialMedia(input: ScanSocialMediaInput): Promise<ScanSocialMediaOutput> {
    // For demonstration purposes, we are using a mock function.
    // In a real-world scenario, you would define a tool to fetch posts from an API
    // and then use a prompt to analyze the results.
    console.log(`Scanning for social media posts on topic: ${input.topic}`);
    const mockData = await getMockSocialPosts(input.topic, 10);
    return ScanSocialMediaOutputSchema.parse(mockData);
}

const scanSocialMediaFlow = ai.defineFlow(
    {
      name: 'scanSocialMediaFlow',
      inputSchema: ScanSocialMediaInputSchema,
      outputSchema: ScanSocialMediaOutputSchema,
    },
    async (input) => {
      return await scanSocialMedia(input);
    }
  );
