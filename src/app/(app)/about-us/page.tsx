import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Goal, Handshake } from "lucide-react";
import Image from "next/image";

export default function AboutUsPage() {
    return (
        <div className="p-4 md:p-6 lg:p-8 space-y-6">
            <Card>
                <CardHeader className="text-center">
                    <Goal className="mx-auto h-16 w-16 text-primary mb-4" />
                    <CardTitle className="text-3xl">Our Mission</CardTitle>
                    <CardDescription className="max-w-2xl mx-auto text-lg">
                        To empower individuals and organizations with transparent, accessible, and reliable tools to combat digital deception, fostering a more informed and trustworthy online ecosystem.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-12 pt-8">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h3 className="text-2xl font-semibold flex items-center gap-3"><Users className="w-8 h-8 text-primary" /> Who We Are</h3>
                            <p className="text-muted-foreground mt-2">
                                This Fake News Detection System is a project born from a passion for truth and a concern for the future of digital information. We are a dedicated team of developers, AI researchers, and media analysts committed to leveraging cutting-edge technology for social good. Our background spans across machine learning, cybersecurity, and journalism, giving us a unique perspective on the challenges of misinformation.
                            </p>
                        </div>
                        <Image src="https://placehold.co/600x400.png" data-ai-hint="team collaboration" alt="Our Team" width={600} height={400} className="rounded-lg shadow-md" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                         <Image src="https://placehold.co/600x400.png" data-ai-hint="digital future" alt="Our Motivation" width={600} height={400} className="rounded-lg shadow-md md:order-last" />
                        <div>
                            <h3 className="text-2xl font-semibold flex items-center gap-3"><Handshake className="w-8 h-8 text-primary" /> Our Motivation</h3>
                            <p className="text-muted-foreground mt-2">
                                In an era where seeing is no longer believing, the line between reality and fabrication has blurred. Deepfakes and sophisticated fake news campaigns pose a significant threat to democracy, social trust, and personal security. We were motivated to create this system not just as a technological tool, but as a public utility to help everyone navigate the complexities of the modern digital landscape with greater confidence. We believe in a future where technology serves to illuminate the truth, not obscure it.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
