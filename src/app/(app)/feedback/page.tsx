import { FeedbackForm } from "@/components/feedback-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function FeedbackPage() {
    return (
        <div className="p-4 md:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl">Feedback & Suggestions</CardTitle>
                    <CardDescription>
                        Help us improve! Report a false positive/negative, suggest a feature, or share your thoughts.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <FeedbackForm />
                </CardContent>
            </Card>
        </div>
    )
}
