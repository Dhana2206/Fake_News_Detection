import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Puzzle, Smartphone, ShieldCheck } from "lucide-react";
import Image from "next/image";

export default function MobileExtensionPage() {
    return (
        <div className="p-4 md:p-6 lg:p-8 space-y-6">
            <Card>
                <CardHeader className="text-center">
                    <ShieldCheck className="mx-auto h-16 w-16 text-primary mb-4" />
                    <CardTitle className="text-3xl">Extending Our Reach</CardTitle>
                    <CardDescription className="max-w-2xl mx-auto text-lg">
                        Bringing fake news detection directly into your workflow with our planned browser extension and mobile application.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-12 pt-8">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h3 className="text-2xl font-semibold flex items-center gap-3"><Puzzle className="w-8 h-8 text-primary" /> Browser Extension</h3>
                            <p className="text-muted-foreground mt-2">
                                Imagine having a powerful fact-checker built right into your browser. Our planned Chrome and Edge extension will allow you to analyze news articles and social media posts on any website with a single click. It will overlay credibility scores directly on the page, flag suspicious content in real-time, and provide a seamless way to protect yourself from misinformation without ever leaving your current tab. This feature is currently in the conceptual phase.
                            </p>
                        </div>
                        <Image src="https://placehold.co/600x400.png" data-ai-hint="browser extension interface" alt="Browser Extension Mockup" width={600} height={400} className="rounded-lg shadow-md" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                         <Image src="https://placehold.co/600x400.png" data-ai-hint="mobile app screen" alt="Mobile App Mockup" width={600} height={400} className="rounded-lg shadow-md md:order-last" />
                        <div>
                            <h3 className="text-2xl font-semibold flex items-center gap-3"><Smartphone className="w-8 h-8 text-primary" /> Mobile App</h3>
                            <p className="text-muted-foreground mt-2">
                               For on-the-go verification, our lightweight Android and iOS app will provide instant analysis at your fingertips. Quickly share a link, paste text, or upload an image from your phone to get an immediate credibility report. The mobile app will be designed for speed and simplicity, making it easy to check information before you share it, helping to stop the spread of fake news directly from the source. This feature is also in the planning stages.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
