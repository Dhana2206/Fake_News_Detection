
'use client';

import { useEffect, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { handleFakeNewsAnalysis } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { AlertCircle, Loader2, Sparkles, RefreshCcw } from 'lucide-react';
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
          Analyze Text
        </>
      )}
    </Button>
  );
}

const getTrustScoreInfo = (score: number): { level: string; color: string } => {
  if (score < 0.4) return { level: 'Low Trust', color: 'text-red-600' };
  if (score < 0.7) return { level: 'Medium Trust', color: 'text-yellow-600' };
  return { level: 'High Trust', color: 'text-green-600' };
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
  };

  if (state.result) {
    const { trustScore, analysis } = state.result;
    const trustPercent = Math.round(trustScore * 100);
    const { level, color } = getTrustScoreInfo(trustScore);

    return (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Analysis Complete</CardTitle>
          <CardDescription>Review the results of the fake news analysis below.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Trust Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline space-x-2">
                <p className="text-4xl font-bold">{trustPercent}%</p>
                <p className={`text-xl font-semibold ${color}`}>{level}</p>
              </div>
              <Progress value={trustPercent} className="mt-4" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Detailed Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{analysis}</p>
            </CardContent>
          </Card>
          
          <Button onClick={handleReset} variant="outline" className="w-full">
            <RefreshCcw className="mr-2 h-4 w-4" />
            Analyze New Text
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card key={formKey} className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Analyze Text Content</CardTitle>
        <CardDescription>Paste news articles, social media posts, or other text to evaluate its authenticity.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <Textarea
            name="text"
            placeholder="Paste your text here... (minimum 50 characters)"
            className="min-h-[200px] text-base"
            required
            minLength={50}
          />
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
