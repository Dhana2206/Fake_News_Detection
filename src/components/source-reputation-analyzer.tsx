
'use client';

import { useEffect, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { handleSourceReputationAnalysis } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Loader2, Sparkles, RefreshCcw, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  result: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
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

const getReputationScoreInfo = (score: number): { level: string; color: string } => {
  if (score < 0.4) return { level: 'Low Reputation', color: 'text-red-600' };
  if (score < 0.7) return { level: 'Mixed Reputation', color: 'text-yellow-600' };
  return { level: 'Good Reputation', color: 'text-green-600' };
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
  };

  if (state.result) {
    const { reputationScore, summary, knownBiases } = state.result;
    const reputationPercent = Math.round(reputationScore * 100);
    const { level, color } = getReputationScoreInfo(reputationScore);

    return (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Analysis Complete</CardTitle>
          <CardDescription>Review the results of the source reputation analysis below.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Reputation Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline space-x-2">
                <p className="text-4xl font-bold">{reputationPercent}%</p>
                <p className={`text-xl font-semibold ${color}`}>{level}</p>
              </div>
              <Progress value={reputationPercent} className="mt-4" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Source Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{summary}</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Known Biases</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{knownBiases}</p>
            </CardContent>
          </Card>
          
          <Button onClick={handleReset} variant="outline" className="w-full">
            <RefreshCcw className="mr-2 h-4 w-4" />
            Analyze Another Source
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card key={formKey} className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Analyze Source Reputation</CardTitle>
        <CardDescription>Enter the URL of a news source or website to evaluate its credibility and bias.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="relative">
            <ExternalLink className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              name="url"
              type="url"
              placeholder="https://example.com"
              className="pl-10 text-base"
              required
            />
          </div>
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
