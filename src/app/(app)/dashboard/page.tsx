import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldCheck, ScanSearch, Newspaper, Cpu, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

export default function DashboardPage() {
    const features = [
    {
      icon: ScanSearch,
      title: "Deepfake Detector",
      description: "Upload an image or video to analyze it for signs of AI manipulation and deepfakes.",
    },
    {
      icon: Newspaper,
      title: "Fake News Checker",
      description: "Verify the authenticity of news articles and text content by pasting text or a URL.",
    },
    {
      icon: Cpu,
      title: "Live News Scanner",
      description: "Get real-time analysis on trending news topics to stay ahead of misinformation campaigns.",
    }
  ];

  return (
    <div className="flex flex-col flex-1">
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <section className="text-center py-16 md:py-24 lg:py-32 bg-card rounded-2xl shadow-lg border">
            <ShieldCheck className="mx-auto h-16 w-16 text-primary mb-4" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary">
              Welcome to the Fake News Detection System
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
              Your AI-powered shield against digital deception. We provide state-of-the-art tools to detect deepfakes, analyze fake news, and verify information authenticity in real-time.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/deepfake-detector">Get Started <ArrowRight className="ml-2" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/how-it-works">How It Works</Link>
              </Button>
            </div>
          </section>

          <section className="py-16 md:py-24">
            <h2 className="text-3xl font-bold text-center mb-12">Our Features</h2>
             <Carousel className="w-full max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-4xl mx-auto" opts={{ loop: true }}>
              <CarouselContent>
                {features.map((feature, index) => (
                  <CarouselItem key={index}>
                    <div className="p-1">
                      <Card className="text-center h-full flex flex-col justify-between min-h-[250px]">
                        <CardHeader>
                          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                            <feature.icon className="h-8 w-8 text-primary" />
                          </div>
                          <CardTitle className="mt-4">{feature.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <CardDescription>
                            {feature.description}
                          </CardDescription>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </Carousel>
          </section>
        </div>
      </main>
      <footer className="w-full mt-auto py-6 px-4 md:px-6 border-t bg-card">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Fake News Detection System. All Rights Reserved.
          </p>
      </footer>
    </div>
  );
}
