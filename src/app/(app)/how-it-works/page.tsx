import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Cpu, ScanFace, FileCheck2, Bot } from "lucide-react";

export default function HowItWorksPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
        <Card>
            <CardHeader>
                <CardTitle className="text-3xl">How It Works</CardTitle>
                <CardDescription>Understanding the technology behind our Fake News Detection System.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                <div className="space-y-4">
                    <h3 className="text-2xl font-semibold flex items-center gap-3"><Bot className="w-8 h-8 text-primary" /> Core AI Engine</h3>
                    <p className="text-muted-foreground">
                        This system is powered by Google's state-of-the-art generative AI models, including the Gemini family. These large language models (LLMs) have been trained on vast amounts of text, image, and video data, enabling them to understand and analyze content with a high degree of nuance. We leverage this power through Genkit, a flexible framework for building production-ready AI applications.
                    </p>
                </div>
                
                <div className="space-y-4">
                    <h3 className="text-2xl font-semibold flex items-center gap-3"><ScanFace className="w-8 h-8 text-primary" /> Deepfake Detection</h3>
                    <p className="text-muted-foreground">
                        When you upload an image or video, our system sends it to a specialized multimodal AI model. The model analyzes the media for subtle inconsistencies and artifacts that are invisible to the human eye but are common tell-tale signs of AI generation. This includes analyzing pixel patterns, lighting inconsistencies, unnatural facial expressions, and strange blinking patterns to determine the probability of it being a deepfake.
                    </p>
                </div>

                <div className="space-y-4">
                    <h3 className="text-2xl font-semibold flex items-center gap-3"><FileCheck2 className="w-8 h-8 text-primary" /> Fake News Analysis</h3>
                    <p className="text-muted-foreground">
                        For text and URL analysis, we use a multi-faceted approach. The AI model examines the linguistic patterns of the text, checking for sensationalism, emotional manipulation, and grammatical errors often found in misinformation. When a URL is provided, the model assesses the reputation of the source domain based on its vast knowledge base of the internet, looking for known biases, historical accuracy, and ownership information to generate a comprehensive trust score.
                    </p>
                </div>

                <div className="space-y-4">
                    <h3 className="text-2xl font-semibold flex items-center gap-3"><Cpu className="w-8 h-8 text-primary" /> Continuous Improvement</h3>
                    <p className="text-muted-foreground">
                        The world of digital information and AI is constantly evolving. We are committed to continuously updating our models and methodologies to stay ahead of new techniques used to create deceptive content. User feedback is a crucial part of this process, helping us to refine our algorithms and improve detection accuracy.
                    </p>
                </div>
            </CardContent>
        </Card>
    </div>
  )
}
