'use client';

import { useEffect, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { handleSourceReputationAnalysis } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Loader2, Sparkles, RefreshCcw, ExternalLink, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  result: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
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
          Analyze Source
        </>
      )}
    </Button>
  );
}

const getReputationScoreInfo = (score: number): { level: string; color: string; indicatorClass: string; Icon: React.ElementType } => {
    if (score < 0.4) return { level: 'Low Reputation', color: 'text-destructive', indicatorClass: 'bg-destructive', Icon: ShieldAlert };
    if (score < 0.7) return { level: 'Mixed Reputation', color: 'text-yellow-500', indicatorClass: 'bg-yellow-500', Icon: ShieldAlert };
    return { level: 'Good Reputation', color: 'text-green-500', indicatorClass: 'bg-green-500', Icon: ShieldCheck };
};

export function SourceReputationAnalyzer() {
  const [state, formAction] = useFormState(handleSourceReputationAnalysis, initialState);
  const [formKey, setFormKey] = useState(Date.now());
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Analysis Error",
        description: state.error,
      });
    }
  }, [state.error, toast]);

  const handleReset = () => {
    setFormKey(Date.now());
    state.result = null;
    state.error = null;
  };

  if (state.result) {
    const { reputationScore, summary, knownBiases } = state.result;
    const reputationPercent = Math.round(reputationScore * 100);
    const { level, color, indicatorClass, Icon } = getReputationScoreInfo(reputationScore);

    return (
      <Card className="w-full shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
        <CardHeader>
            <div className="flex items-center gap-4">
                <Icon className={`h-10 w-10 ${color}`} />
                <div>
                    <CardTitle className="text-2xl">Analysis Complete</CardTitle>
                    <CardDescription>Review the results of the source reputation analysis below.</CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <Card className="bg-secondary/50">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">Reputation Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline space-x-3">
                <p className="text-5xl font-bold">{reputationPercent}<span className="text-3xl text-muted-foreground">%</span></p>
                <p className={`text-xl font-semibold ${color}`}>{level}</p>
              </div>
              <Progress value={reputationPercent} className="mt-4 h-3" indicatorClassName={indicatorClass} />
            </CardContent>
          </Card>

          <Card className="bg-secondary/50">
            <CardHeader>
              <CardTitle>Source Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap font-mono">{summary}</p>
            </CardContent>
          </Card>
          
          <Card className="bg-secondary/50">
            <CardHeader>
              <CardTitle>Known Biases</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap font-mono">{knownBiases}</p>
            </CardContent>
          </Card>
          
          <Button onClick={handleReset} variant="outline" size="lg" className="w-full">
            <RefreshCcw className="mr-2 h-4 w-4" />
            Analyze Another Source
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card key={formKey} className="w-full shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
      <CardHeader>
        <CardTitle className="text-3xl">Analyze Source Reputation</CardTitle>
        <CardDescription>Enter the URL of a news source or website to evaluate its credibility and bias.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
          <div className="relative">
            <ExternalLink className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              name="url"
              type="url"
              placeholder="https://example.com"
              className="pl-10 text-base h-12 bg-secondary/50"
              required
            />
          </div>
          <div className="flex justify-end">
            <SubmitButton />
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
