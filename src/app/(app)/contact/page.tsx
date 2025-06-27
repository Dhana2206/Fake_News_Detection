import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, MessageSquare, Briefcase } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
    return (
        <div className="p-4 md:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl">Contact & Support</CardTitle>
                    <CardDescription>We're here to help. Reach out to us through any of the channels below.</CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card className="bg-background/50">
                        <CardHeader className="flex flex-row items-center gap-4">
                            <Mail className="w-8 h-8 text-primary" />
                            <CardTitle>General Inquiries</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">For general questions and information.</p>
                            <Button asChild variant="link" className="p-0 mt-2">
                                <a href="mailto:contact@veritasvision.app">contact@veritasvision.app</a>
                            </Button>
                        </CardContent>
                    </Card>
                    <Card className="bg-background/50">
                        <CardHeader className="flex flex-row items-center gap-4">
                            <MessageSquare className="w-8 h-8 text-primary" />
                            <CardTitle>Feedback</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">To provide feedback or suggestions.</p>
                             <Button asChild variant="link" className="p-0 mt-2">
                                <Link href="/feedback">Go to Feedback Form</Link>
                            </Button>
                        </CardContent>
                    </Card>
                    <Card className="bg-background/50">
                        <CardHeader className="flex flex-row items-center gap-4">
                            <Briefcase className="w-8 h-8 text-primary" />
                            <CardTitle>Partnerships</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">For business and partnership inquiries.</p>
                             <Button asChild variant="link" className="p-0 mt-2">
                                <a href="mailto:partners@veritasvision.app">partners@veritasvision.app</a>
                            </Button>
                        </CardContent>
                    </Card>
                </CardContent>
            </Card>
        </div>
    )
}
