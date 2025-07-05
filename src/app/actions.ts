
'use server';

import { analyzeUploadedMedia, type AnalyzeUploadedMediaOutput } from '@/ai/flows/analyze-uploaded-media';
import { analyzeTextForFakeNews, type AnalyzeTextForFakeNewsOutput } from '@/ai/flows/analyze-text-for-fake-news';
import { checkSourceReputation, type CheckSourceReputationOutput } from '@/ai/flows/check-source-reputation';
import { scanLiveNews, type ScanLiveNewsOutput } from '@/ai/flows/scan-live-news';
import { scanSocialMedia, type ScanSocialMediaOutput } from '@/ai/flows/scan-social-media';

const fileToDataUri = async (file: File): Promise<string> => {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    return `data:${file.type};base64,${buffer.toString('base64')}`;
};

interface DeepfakeAnalysisState {
    result: AnalyzeUploadedMediaOutput | null;
    error: string | null;
}

export async function handleDeepfakeAnalysis(
    prevState: DeepfakeAnalysisState,
    formData: FormData
): Promise<DeepfakeAnalysisState> {
    const file = formData.get('media') as File;

    if (!file || file.size === 0) {
        return { result: null, error: 'Please select a file to analyze.' };
    }
    
    // 50MB limit
    if (file.size > 50 * 1024 * 1024) {
        return { result: null, error: 'File size must be less than 50MB.' };
    }

    try {
        const mediaDataUri = await fileToDataUri(file);
        const result = await analyzeUploadedMedia({ mediaDataUri });
        return { result, error: null };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        return { result: null, error: `An error occurred during analysis: ${errorMessage}` };
    }
}

interface FakeNewsAnalysisState {
    result: AnalyzeTextForFakeNewsOutput | null;
    error: string | null;
}

export async function handleFakeNewsAnalysis(
    prevState: FakeNewsAnalysisState,
    formData: FormData
): Promise<FakeNewsAnalysisState> {
    const text = formData.get('text') as string;
    const language = formData.get('language') as string;

    if (!text || text.trim().length === 0) {
        return { result: null, error: 'Please enter text to analyze.' };
    }
    
    if (text.trim().length < 50) {
        return { result: null, error: 'Please enter at least 50 characters for a meaningful analysis.' };
    }

    try {
        const result = await analyzeTextForFakeNews({ text, language });
        return { result, error: null };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        return { result: null, error: `An error occurred during analysis: ${errorMessage}` };
    }
}

interface SourceReputationAnalysisState {
    result: CheckSourceReputationOutput | null;
    error: string | null;
}

export async function handleSourceReputationAnalysis(
    prevState: SourceReputationAnalysisState,
    formData: FormData
): Promise<SourceReputationAnalysisState> {
    const url = formData.get('url') as string;

    if (!url || url.trim().length === 0) {
        return { result: null, error: 'Please enter a URL to analyze.' };
    }
    
    try {
        // Basic URL validation
        new URL(url);
    } catch (_) {
        return { result: null, error: 'Please enter a valid URL.' };
    }

    try {
        const result = await checkSourceReputation({ url });
        return { result, error: null };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        return { result: null, error: `An error occurred during analysis: ${errorMessage}` };
    }
}

interface LiveNewsScanState {
    result: ScanLiveNewsOutput | null;
    error: string | null;
}

export async function handleLiveNewsScan(
    prevState: LiveNewsScanState,
    formData: FormData
): Promise<LiveNewsScanState> {
    const topic = formData.get('topic') as string;

    if (!topic || topic.trim().length === 0) {
        return { result: null, error: 'Please enter a topic to scan.' };
    }
    
    try {
        const result = await scanLiveNews({ topic });
        return { result, error: null };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        return { result: null, error: `An error occurred during analysis: ${errorMessage}` };
    }
}

interface SocialMediaScanState {
    result: ScanSocialMediaOutput | null;
    error: string | null;
}

export async function handleSocialMediaScan(
    prevState: SocialMediaScanState,
    formData: FormData
): Promise<SocialMediaScanState> {
    const topic = formData.get('topic') as string;

    if (!topic || topic.trim().length === 0) {
        return { result: null, error: 'Please enter a topic to scan.' };
    }
    
    try {
        const result = await scanSocialMedia({ topic });
        return { result, error: null };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        return { result: null, error: `An error occurred during analysis: ${errorMessage}` };
    }
}
