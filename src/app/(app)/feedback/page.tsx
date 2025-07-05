import { FeedbackForm } from "@/components/feedback-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function FeedbackPage() {
    return (
        <div className="p-4 md:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl">Community Feedback & Reporting</CardTitle>
                    <CardDescription>
                        Your feedback is crucial for improving our detection models. By reporting incorrect analyses, you help train our system and contribute to a more trustworthy community.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <FeedbackForm />
                </CardContent>
            </Card>
        </div>
    )
}
