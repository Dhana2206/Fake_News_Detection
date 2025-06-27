import { LiveNewsScanner } from "@/components/live-news-scanner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LiveNewsScannerPage() {
    return (
        <div className="p-4 md:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl">Live News Scanner</CardTitle>
                    <CardDescription>Enter a topic to get real-time analysis on trending news articles from across the web.</CardDescription>
                </CardHeader>
                <CardContent>
                    <LiveNewsScanner />
                </CardContent>
            </Card>
        </div>
    )
}
