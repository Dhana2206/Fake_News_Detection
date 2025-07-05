import { SocialMediaScanner } from "@/components/social-media-scanner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SocialMediaScannerPage() {
    return (
        <div className="p-4 md:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl">Social Media Scanner</CardTitle>
                    <CardDescription>Monitor social media for trending topics and analyze posts for misinformation in real-time.</CardDescription>
                </CardHeader>
                <CardContent>
                    <SocialMediaScanner />
                </CardContent>
            </Card>
        </div>
    )
}
