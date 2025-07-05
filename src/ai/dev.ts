import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-uploaded-media.ts';
import '@/ai/flows/analyze-text-for-fake-news.ts';
import '@/ai/flows/check-source-reputation.ts';
import '@/ai/flows/scan-live-news.ts';
import '@/ai/flows/scan-social-media.ts';
import '@/ai/tools/fact-check-tool.ts';
