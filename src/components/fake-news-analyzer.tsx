'use client';

import { useEffect, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { handleFakeNewsAnalysis } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Loader2, Sparkles, RefreshCcw, ShieldAlert, ShieldCheck } from 'lucide-react';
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
          Analyze Text
        </>
      )}
    </Button>
  );
}

const getTrustScoreInfo = (score: number): { level: string; color: string; indicatorClass: string; Icon: React.ElementType } => {
  if (score < 0.4) return { level: 'Low Trust', color: 'text-destructive', indicatorClass: 'bg-destructive', Icon: ShieldAlert };
  if (score < 0.7) return { level: 'Medium Trust', color: 'text-yellow-500', indicatorClass: 'bg-yellow-500', Icon: ShieldAlert };
  return { level: 'High Trust', color: 'text-green-500', indicatorClass: 'bg-green-500', Icon: ShieldCheck };
};

export function FakeNewsAnalyzer() {
  const [state, formAction] = useFormState(handleFakeNewsAnalysis, initialState);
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
    const { trustScore, analysis } = state.result;
    const trustPercent = Math.round(trustScore * 100);
    const { level, color, indicatorClass, Icon } = getTrustScoreInfo(trustScore);

    return (
      <Card className="w-full shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
        <CardHeader>
            <div className="flex items-center gap-4">
                <Icon className={`h-10 w-10 ${color}`} />
                <div>
                    <CardTitle className="text-2xl">Analysis Complete</CardTitle>
                    <CardDescription>Review the results of the fake news analysis below.</CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <Card className="bg-secondary/50">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">Trust Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline space-x-3">
                <p className="text-5xl font-bold">{trustPercent}<span className="text-3xl text-muted-foreground">%</span></p>
                <p className={`text-xl font-semibold ${color}`}>{level}</p>
              </div>
              <Progress value={trustPercent} className="mt-4 h-3" indicatorClassName={indicatorClass} />
            </CardContent>
          </Card>

          <Card className="bg-secondary/50">
            <CardHeader>
              <CardTitle>Detailed Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap font-mono">{analysis}</p>
            </CardContent>
          </Card>
          
          <Button onClick={handleReset} variant="outline" size="lg" className="w-full">
            <RefreshCcw className="mr-2 h-4 w-4" />
            Analyze New Text
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card key={formKey} className="w-full shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
      <CardHeader>
        <CardTitle className="text-3xl">Analyze Text Content</CardTitle>
        <CardDescription>Paste news articles, social media posts, or other text to evaluate its authenticity.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
          <Textarea
            name="text"
            placeholder="Paste your text here... (minimum 50 characters)"
            className="min-h-[250px] text-base bg-secondary/50"
            required
            minLength={50}
          />
          <div className="flex justify-end">
            <SubmitButton />
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
