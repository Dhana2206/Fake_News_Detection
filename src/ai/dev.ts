import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-uploaded-media.ts';
import '@/ai/flows/analyze-text-for-fake-news.ts';
import '@/ai/flows/check-source-reputation.ts';
