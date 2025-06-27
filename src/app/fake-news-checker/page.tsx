import { FakeNewsChecker } from "@/components/fake-news-checker";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function FakeNewsCheckerPage() {
    return (
        <div className="p-4 md:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl">Fake News Checker</CardTitle>
                    <CardDescription>Paste news articles, social media posts, or URLs to evaluate authenticity and source reputation.</CardDescription>
                </CardHeader>
                <CardContent>
                    <FakeNewsChecker />
                </CardContent>
            </Card>
        </div>
    )
}
