'use client';

import { useEffect, useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { handleFakeNewsAnalysis, handleSourceReputationAnalysis } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Loader2, Sparkles, RefreshCcw, ShieldAlert, ShieldCheck, ExternalLink, FileCheck2, XCircle, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import Link from 'next/link';

const initialTextState = { result: null, error: null };
const initialUrlState = { result: null, error: null };

function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Analyze
        </>
      )}
    </Button>
  );
}

const getScoreInfo = (score: number): { level: string; color: string; indicatorClass: string; Icon: React.ElementType } => {
  if (score < 0.4) return { level: 'Low Trust', color: 'text-destructive', indicatorClass: 'bg-destructive', Icon: ShieldAlert };
  if (score < 0.7) return { level: 'Medium Trust', color: 'text-orange-500', indicatorClass: 'bg-orange-500', Icon: ShieldAlert };
  return { level: 'High Trust', color: 'text-green-500', indicatorClass: 'bg-green-500', Icon: ShieldCheck };
};


// New helper for fact check results
const getFactCheckInfo = (rating: string): { color: string; Icon: React.ElementType; borderColor: string } => {
    switch (rating.toLowerCase()) {
        case 'true':
            return { color: 'text-green-500', Icon: ShieldCheck, borderColor: 'border-green-500' };
        case 'false':
            return { color: 'text-destructive', Icon: XCircle, borderColor: 'border-destructive' };
        case 'misleading':
            return { color: 'text-orange-500', Icon: AlertTriangle, borderColor: 'border-orange-500' };
        default: // 'unproven' or other
            return { color: 'text-muted-foreground', Icon: FileCheck2, borderColor: 'border-muted-foreground' };
    }
};


export function FakeNewsChecker() {
  const [textState, textFormAction] = useActionState(handleFakeNewsAnalysis, initialTextState);
  const [urlState, urlFormAction] = useActionState(handleSourceReputationAnalysis, initialUrlState);

  const [formKey, setFormKey] = useState(Date.now());
  const { toast } = useToast();
  const { pending: textPending } = useFormStatus();
  const { pending: urlPending } = useFormStatus();

  const [activeTab, setActiveTab] = useState("text");
  const [result, setResult] = useState<any>(null);
  const [resultType, setResultType] = useState<'text' | 'url' | null>(null);

  useEffect(() => {
    if (textState.error) {
      toast({ variant: "destructive", title: "Analysis Error", description: textState.error });
    } else if (textState.result) {
      setResult(textState.result);
      setResultType('text');
    }
  }, [textState, toast]);

  useEffect(() => {
    if (urlState.error) {
        toast({ variant: "destructive", title: "Analysis Error", description: urlState.error });
    } else if (urlState.result) {
        setResult(urlState.result);
        setResultType('url');
    }
  }, [urlState, toast]);

  const handleReset = () => {
    setFormKey(Date.now());
    setResult(null);
    setResultType(null);
    textState.result = null;
    textState.error = null;
    urlState.result = null;
    urlState.error = null;
  };

  if (result && resultType) {
    const isTextResult = resultType === 'text';
    const score = isTextResult ? result.trustScore : result.reputationScore;
    const scorePercent = Math.round(score * 100);
    const { level, color, indicatorClass, Icon } = getScoreInfo(score);

    return (
      <Card className="w-full shadow-lg">
        <CardHeader>
            <div className="flex items-center gap-4">
                <Icon className={`h-10 w-10 ${color}`} />
                <div>
                    <CardTitle className="text-2xl">Analysis Complete</CardTitle>
                    <CardDescription>Review the results of the analysis below.</CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <Card className="bg-background/50">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">{isTextResult ? 'Content Credibility Score' : 'Source Trust Index'}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline space-x-3">
                <p className="text-5xl font-bold">{scorePercent}<span className="text-3xl text-muted-foreground">%</span></p>
                <p className={`text-xl font-semibold ${color}`}>{level}</p>
              </div>
              <Progress value={scorePercent} className="mt-4 h-3" indicatorClassName={indicatorClass} />
            </CardContent>
          </Card>

          <Card className="bg-background/50">
            <CardHeader>
              <CardTitle>{isTextResult ? 'Detailed Analysis' : 'Source Summary'}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap font-mono bg-secondary p-3 rounded-md">{isTextResult ? result.analysis : result.summary}</p>
            </CardContent>
          </Card>

          {isTextResult && result.factChecks && result.factChecks.length > 0 && (
            <Card className="bg-background/50">
              <CardHeader>
                <CardTitle>Fact-Checking Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {result.factChecks.map((check: any, index: number) => {
                    const { color: factColor, Icon: FactIcon, borderColor } = getFactCheckInfo(check.rating);
                    return (
                      <div key={index} className={`border-l-4 ${borderColor} pl-4`}>
                        <p className="font-semibold italic text-muted-foreground">Claim: "{check.claim}"</p>
                        <div className="flex items-center gap-2 mt-2">
                            <FactIcon className={`h-5 w-5 ${factColor}`} />
                            <p className={`font-semibold ${factColor}`}>{check.rating}</p>
                            <span className="text-muted-foreground">via</span>
                            <a href={check.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline flex items-center gap-1">
                                {check.source} <ExternalLink className="h-3 w-3" />
                            </a>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2 pl-1">{check.summary}</p>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          {!isTextResult && (
             <Card className="bg-background/50">
             <CardHeader>
               <CardTitle>Known Biases</CardTitle>
             </CardHeader>
             <CardContent>
               <p className="text-sm text-muted-foreground whitespace-pre-wrap font-mono bg-secondary p-3 rounded-md">{result.knownBiases}</p>
             </CardContent>
           </Card>
          )}
          
          <div className="space-y-2">
            <Button onClick={handleReset} variant="outline" size="lg" className="w-full">
                <RefreshCcw className="mr-2 h-4 w-4" />
                Analyze Something Else
            </Button>
            <div className="text-center text-sm text-muted-foreground">
                Think this result is incorrect? <Button variant="link" asChild className="p-0 h-auto"><Link href="/feedback">Let us know</Link></Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div key={formKey}>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="text">Analyze Text</TabsTrigger>
                <TabsTrigger value="url">Analyze URL</TabsTrigger>
            </TabsList>
            <TabsContent value="text">
                <form action={textFormAction} className="space-y-6 mt-4">
                    <div className="space-y-2">
                        <Label htmlFor="language-select">Analysis Language</Label>
                        <Select name="language" defaultValue="English">
                            <SelectTrigger id="language-select" className="bg-card">
                                <SelectValue placeholder="Select a language..." />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="English">English</SelectItem>
                                <SelectItem value="Hindi">Hindi (हिन्दी)</SelectItem>
                                <SelectItem value="Telugu">Telugu (తెలుగు)</SelectItem>
                                <SelectItem value="Tamil">Tamil (தமிழ்)</SelectItem>
                                <SelectItem value="Spanish">Spanish (Español)</SelectItem>
                                <SelectItem value="French">French (Français)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <Textarea
                        name="text"
                        placeholder="Paste your text here... (minimum 50 characters)"
                        className="min-h-[250px] text-base bg-card"
                        required
                        minLength={50}
                    />
                    <div className="flex justify-end">
                        <SubmitButton pending={textPending} />
                    </div>
                </form>
            </TabsContent>
            <TabsContent value="url">
                <form action={urlFormAction} className="space-y-6 mt-4">
                    <div className="relative">
                        <ExternalLink className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                        name="url"
                        type="url"
                        placeholder="https://example.com"
                        className="pl-10 text-base h-12 bg-card"
                        required
                        />
                    </div>
                    <div className="flex justify-end">
                        <SubmitButton pending={urlPending} />
                    </div>
                </form>
            </TabsContent>
        </Tabs>
    </div>
  );
}
