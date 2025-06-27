import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DeepfakeDetector } from "@/components/deepfake-detector"
import { FakeNewsAnalyzer } from "@/components/fake-news-analyzer"
import { SourceReputationAnalyzer } from "@/components/source-reputation-analyzer"
import { HistoricalContextAnalyzer } from "@/components/historical-context-analyzer"
import { ScanSearch, Newspaper, ExternalLink, ShieldCheck, History } from "lucide-react"

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <div className="relative w-full">
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
        <header className="relative z-20 w-full">
          <div className="container mx-auto flex h-32 items-center justify-center text-center px-4 md:px-6">
            <div className="flex flex-col items-center space-y-2">
              <ShieldCheck className="h-12 w-12 text-primary" />
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl bg-gradient-to-r from-primary via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Veritas Vision
              </h1>
              <p className="text-lg text-muted-foreground">
                Your AI-powered shield against digital deception.
              </p>
            </div>
          </div>
        </header>
      </div>

      <main className="flex w-full flex-1 flex-col items-center py-8">
        <div className="container w-full max-w-5xl px-4 md:px-6">
          <Tabs defaultValue="deepfake" className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto sm:h-14 rounded-xl bg-card border p-2">
              <TabsTrigger value="deepfake" className="text-base rounded-lg py-2.5 flex items-center gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-none">
                <ScanSearch className="h-5 w-5" />
                Deepfake Detector
              </TabsTrigger>
              <TabsTrigger value="fakenews" className="text-base rounded-lg py-2.5 flex items-center gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-none">
                <Newspaper className="h-5 w-5" />
                Fake News Analyzer
              </TabsTrigger>
              <TabsTrigger value="source" className="text-base rounded-lg py-2.5 flex items-center gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-none">
                <ExternalLink className="h-5 w-5" />
                Source Checker
              </TabsTrigger>
              <TabsTrigger value="history" className="text-base rounded-lg py-2.5 flex items-center gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-none">
                <History className="h-5 w-5" />
                Historical Context
              </TabsTrigger>
            </TabsList>
            <TabsContent value="deepfake" className="mt-8">
              <DeepfakeDetector />
            </TabsContent>
            <TabsContent value="fakenews" className="mt-8">
              <FakeNewsAnalyzer />
            </TabsContent>
            <TabsContent value="source" className="mt-8">
              <SourceReputationAnalyzer />
            </TabsContent>
            <TabsContent value="history" className="mt-8">
              <HistoricalContextAnalyzer />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <footer className="w-full mt-auto py-6 px-4 md:px-6 border-t border-white/5">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Veritas Vision. All Rights Reserved.
          </p>
      </footer>
    </div>
  )
}
