import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DeepfakeDetector } from "@/components/deepfake-detector"
import { FakeNewsAnalyzer } from "@/components/fake-news-analyzer"
import { SourceReputationAnalyzer } from "@/components/source-reputation-analyzer"
import { ScanSearch, Newspaper, ExternalLink } from "lucide-react"

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="w-full shrink-0 border-b-2 border-primary/20 bg-card">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
          <div className="flex items-center space-x-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-8 w-8 text-primary"
            >
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z" />
              <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
              <path d="M12 12v6" />
            </svg>
            <h1 className="text-2xl font-bold text-primary font-headline tracking-tight sm:text-3xl">
              Veritas Vision
            </h1>
          </div>
          <p className="hidden text-muted-foreground md:block">
            AI-powered deepfake and fake news detection.
          </p>
        </div>
      </header>
      <main className="flex w-full flex-1 flex-col items-center py-8">
        <div className="container w-full max-w-4xl px-4 md:px-6">
          <Tabs defaultValue="deepfake" className="w-full">
            <TabsList className="grid w-full grid-cols-3 h-12 rounded-lg">
              <TabsTrigger value="deepfake" className="text-base rounded-md">
                <ScanSearch className="mr-2 h-5 w-5" />
                Deepfake Detector
              </TabsTrigger>
              <TabsTrigger value="fakenews" className="text-base rounded-md">
                <Newspaper className="mr-2 h-5 w-5" />
                Fake News Analyzer
              </TabsTrigger>
              <TabsTrigger value="source" className="text-base rounded-md">
                <ExternalLink className="mr-2 h-5 w-5" />
                Source Checker
              </TabsTrigger>
            </TabsList>
            <TabsContent value="deepfake" className="mt-6">
              <DeepfakeDetector />
            </TabsContent>
            <TabsContent value="fakenews" className="mt-6">
              <FakeNewsAnalyzer />
            </TabsContent>
            <TabsContent value="source" className="mt-6">
              <SourceReputationAnalyzer />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <footer className="w-full mt-auto py-6 px-4 md:px-6 border-t bg-card">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Veritas Vision. All Rights Reserved.
          </p>
      </footer>
    </div>
  )
}
