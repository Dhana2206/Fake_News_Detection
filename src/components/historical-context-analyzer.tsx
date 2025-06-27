'use client';

import { useEffect, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { handleHistoricalContextAnalysis } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles, RefreshCcw, History, BookOpenCheck } from 'lucide-react';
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
          Researching...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Get Context
        </>
      )}
    </Button>
  );
}

export function HistoricalContextAnalyzer() {
  const [state, formAction] = useFormState(handleHistoricalContextAnalysis, initialState);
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
    const { summary, keyEvents } = state.result;

    return (
      <Card className="w-full shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
        <CardHeader>
            <div className="flex items-center gap-4">
                <BookOpenCheck className={`h-10 w-10 text-primary`} />
                <div>
                    <CardTitle className="text-2xl">Historical Context</CardTitle>
                    <CardDescription>A summary of historical events to provide you with more context.</CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <Card className="bg-secondary/50">
            <CardHeader>
              <CardTitle>Historical Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap font-mono">{summary}</p>
            </CardContent>
          </Card>
          
          <Card className="bg-secondary/50">
            <CardHeader>
              <CardTitle>Key Events Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative pl-6">
                <div className="absolute left-0 top-0 h-full w-0.5 bg-primary/20" />
                {keyEvents.map((event, index) => (
                  <div key={index} className="relative mb-6 last:mb-0">
                    <div className="absolute -left-[30.5px] top-1 h-4 w-4 rounded-full bg-primary ring-4 ring-background" />
                    <p className="font-bold text-primary">{event.year}</p>
                    <p className="text-sm text-muted-foreground">{event.event}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </CardContent>
        <CardFooter className="border-t border-border/50 pt-6">
            <Button onClick={handleReset} variant="outline" size="lg" className="w-full">
                <RefreshCcw className="mr-2 h-4 w-4" />
                Analyze Another Topic
            </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card key={formKey} className="w-full shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
      <CardHeader>
        <CardTitle className="text-3xl">Get Historical Context</CardTitle>
        <CardDescription>Enter a topic, person, or event to get historical background and better understand its origins.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
          <div className="relative">
            <History className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              name="topic"
              type="text"
              placeholder="e.g. The history of yellow journalism"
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
