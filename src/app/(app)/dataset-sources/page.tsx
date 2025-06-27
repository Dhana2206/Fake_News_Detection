import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const sources = [
    {
        name: "Google AI & Gemini",
        description: "Our core analysis is powered by Google's advanced Gemini family of models, providing state-of-the-art understanding of text, images, and video.",
        url: "https://deepmind.google/technologies/gemini/"
    },
    {
        name: "FaceForensics++",
        description: "A large-scale dataset of manipulated facial videos. Our models are trained on data like this to recognize the patterns and artifacts of deepfakes.",
        url: "https://github.com/ondyari/FaceForensics"
    },
    {
        name: "LIAR Dataset",
        description: "A publicly available dataset for fake news detection, containing thousands of short statements with labels for their truthfulness. This helps in training our text analysis models.",
        url: "https://www.cs.ucsb.edu/~william/papers/acl2017.pdf"
    },
    {
        name: "News APIs (Conceptual)",
        description: "For features like the Live News Scanner, we conceptualize using reputable news aggregator APIs (e.g., GNews, NewsAPI) to fetch trending articles for real-time analysis.",
        url: "#"
    }
]

export default function DatasetSourcesPage() {
    return (
        <div className="p-4 md:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl">Datasets & Sources</CardTitle>
                    <CardDescription>The foundational data and technologies that power our analysis.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {sources.map((source, index) => (
                        <Card key={index} className="bg-background/50">
                            <CardHeader>
                                <CardTitle className="text-xl flex items-center justify-between">
                                    {source.name}
                                    {source.url !== '#' && (
                                        <Button asChild variant="ghost" size="icon">
                                            <a href={source.url} target="_blank" rel="noopener noreferrer">
                                                <ExternalLink className="w-4 h-4" />
                                            </a>
                                        </Button>
                                    )}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{source.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </CardContent>
            </Card>
        </div>
    )
}
