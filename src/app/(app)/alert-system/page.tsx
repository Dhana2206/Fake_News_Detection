import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Siren, TrendingUp, Building, Mail } from "lucide-react";
import Image from "next/image";

export default function AlertSystemPage() {
    return (
        <div className="p-4 md:p-6 lg:p-8 space-y-6">
            <Card>
                <CardHeader className="text-center">
                    <Siren className="mx-auto h-16 w-16 text-primary mb-4" />
                    <CardTitle className="text-3xl">Proactive Alert System</CardTitle>
                    <CardDescription className="max-w-2xl mx-auto text-lg">
                        A conceptual feature for monitoring misinformation trends and notifying key organizations in real-time.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-12 pt-8">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h3 className="text-2xl font-semibold flex items-center gap-3"><TrendingUp className="w-8 h-8 text-primary" /> Real-Time Trend Monitoring</h3>
                            <p className="text-muted-foreground mt-2">
                                Our proposed alert system would continuously monitor public data streams for specific keywords related to sensitive topics like elections, public health, and national security. Using advanced AI, it would detect sudden spikes in misinformation or coordinated disinformation campaigns as they emerge, providing an early warning before they can spread widely. This system is designed to be a proactive tool for situational awareness.
                            </p>
                        </div>
                        <Image src="https://placehold.co/600x400.png" data-ai-hint="data trends graph" alt="Trend Monitoring Dashboard" width={600} height={400} className="rounded-lg shadow-md" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                         <Image src="https://placehold.co/600x400.png" data-ai-hint="notification alert interface" alt="Instant Notification System" width={600} height={400} className="rounded-lg shadow-md md:order-last" />
                        <div>
                            <h3 className="text-2xl font-semibold flex items-center gap-3"><Building className="w-8 h-8 text-primary" /> Instant Notifications for Agencies</h3>
                            <p className="text-muted-foreground mt-2">
                                When a significant threat is detected, the system would be capable of automatically generating a detailed alert. This alert could be dispatched to subscribed government bodies, media organizations, and fact-checking agencies via secure channels like encrypted email or a dedicated API. The goal is to provide these organizations with timely, actionable intelligence, enabling them to launch counter-messaging and public awareness campaigns swiftly. This functionality is currently in the planning stage.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
