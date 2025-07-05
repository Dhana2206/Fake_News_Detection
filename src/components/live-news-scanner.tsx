'use client';

import { useEffect, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { handleLiveNewsScan } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Loader2, Sparkles, RefreshCcw, ShieldAlert, ShieldCheck, Flame, ExternalLink, Search } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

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
          Scanning...
        </>
      ) : (
        <>
          <Flame className="mr-2 h-4 w-4" />
          Scan Trending News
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


export function LiveNewsScanner() {
  const [state, formAction] = useFormState(handleLiveNewsScan, initialState);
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

  if (state.result?.articles) {
    const { articles } = state.result;

    return (
      <div className="w-full space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Scan Results</CardTitle>
                <CardDescription>Found {articles.length} trending articles. Review the analysis below.</CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {articles.map((article, index) => {
                        const scorePercent = Math.round(article.trustScore * 100);
                        const { level, color, Icon, indicatorClass } = getScoreInfo(article.trustScore);
                        return (
                            <AccordionItem value={`item-${index}`} key={index}>
                                <AccordionTrigger>
                                    <div className='flex items-center gap-4 text-left'>
                                        <Icon className={`h-6 w-6 shrink-0 ${color}`} />
                                        <div className='flex-1'>
                                            <p className='font-semibold'>{article.title}</p>
                                            <p className='text-sm text-muted-foreground'>{article.source}</p>
                                        </div>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="space-y-4">
                                    <p className="text-sm text-muted-foreground">{article.summary}</p>
                                    <div>
                                        <p className="text-sm font-medium">Trust Score: <span className={color}>{level} ({scorePercent}%)</span></p>
                                        <Progress value={scorePercent} className="mt-2 h-2" indicatorClassName={indicatorClass} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">AI Analysis</p>
                                        <p className="text-sm text-muted-foreground font-mono bg-secondary p-2 rounded-md mt-1">{article.analysis}</p>
                                    </div>
                                    <Button asChild variant="link" className='p-0 h-auto'>
                                        <a href={article.url} target="_blank" rel="noopener noreferrer">
                                            Read Full Article <ExternalLink className='ml-2 h-4 w-4'/>
                                        </a>
                                    </Button>
                                </AccordionContent>
                            </AccordionItem>
                        )
                    })}
                </Accordion>
            </CardContent>
        </Card>
        <Button onClick={handleReset} variant="outline" size="lg" className="w-full">
            <RefreshCcw className="mr-2 h-4 w-4" />
            Scan Another Topic
        </Button>
      </div>
    );
  }

  return (
    <div key={formKey}>
        <form action={formAction} className="space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              name="topic"
              type="text"
              placeholder="e.g. 'US elections', 'AI regulations'"
              className="pl-10 text-base h-12 bg-card"
              required
            />
          </div>
          <div className="flex justify-end">
            <SubmitButton />
          </div>
        </form>
    </div>
  );
}
