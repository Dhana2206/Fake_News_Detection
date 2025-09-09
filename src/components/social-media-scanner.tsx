'use client';

import { useEffect, useState, useMemo, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { handleSocialMediaScan } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles, RefreshCcw, Search, ShieldAlert, ShieldCheck, Twitter, MessageCircle, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from './ui/chart';
import { Pie, PieChart, Cell } from 'recharts';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import Link from 'next/link';

const initialState = {
  result: null,
  error: null,
};

const chartConfig = {
  posts: {
    label: "Posts",
  },
  highTrust: {
    label: "High Trust",
    color: "hsl(var(--chart-2))",
  },
  mediumTrust: {
    label: "Medium Trust",
    color: "hsl(var(--chart-4))",
  },
  lowTrust: {
    label: "Low Trust",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;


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
          <Sparkles className="mr-2 h-4 w-4" />
          Scan Social Media
        </>
      )}
    </Button>
  );
}

const getScoreInfo = (score: number): { level: string; color: string; indicatorClass: string; Icon: React.ElementType } => {
    if (score < 0.4) return { level: 'Low Trust', color: 'text-destructive', indicatorClass: 'bg-destructive', Icon: ShieldAlert };
    if (score < 0.7) return { level: 'Medium Trust', color: 'text-orange-400', indicatorClass: 'bg-orange-400', Icon: ShieldAlert };
    return { level: 'High Trust', color: 'text-green-500', indicatorClass: 'bg-green-500', Icon: ShieldCheck };
};

const getSocialIcon = (source: 'Twitter/X' | 'Facebook' | 'Telegram') => {
    switch(source) {
        case 'Twitter/X':
            return <Twitter className="h-5 w-5 text-sky-500" />;
        case 'Facebook':
            return <MessageCircle className="h-5 w-5 text-blue-600" /> // Using MessageCircle as a stand-in
        case 'Telegram':
            return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-sky-400" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.74l-1.88 8.86c-.18.83-.68 1.03-1.35.64l-2.73-2.02-1.33 1.28c-.15.14-.28.28-.48.48a1.05 1.05 0 01-.72.31l.24-2.8 5.1-4.63c.22-.2.02-.32-.27-.12l-6.3 3.98-2.68-.83c-.83-.26-.84-.81.17-1.19l8.6-3.3c.68-.26 1.2.2 1.01.93z"></path></svg>;
        default:
            return <MessageCircle className="h-5 w-5 text-muted-foreground" />
    }
}


export function SocialMediaScanner() {
  const [state, formAction] = useActionState(handleSocialMediaScan, initialState);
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

  const chartData = useMemo(() => {
    if (!state.result?.posts) return [];
    const counts = { highTrust: 0, mediumTrust: 0, lowTrust: 0 };
    state.result.posts.forEach(post => {
      if (post.trustScore >= 0.7) counts.highTrust++;
      else if (post.trustScore >= 0.4) counts.mediumTrust++;
      else counts.lowTrust++;
    });
    return [
      { name: 'highTrust', value: counts.highTrust, fill: 'var(--color-highTrust)' },
      { name: 'mediumTrust', value: counts.mediumTrust, fill: 'var(--color-mediumTrust)' },
      { name: 'lowTrust', value: counts.lowTrust, fill: 'var(--color-lowTrust)' },
    ].filter(d => d.value > 0);
  }, [state.result]);


  const handleReset = () => {
    setFormKey(Date.now());
    state.result = null;
    state.error = null;
  };

  if (state.result?.posts) {
    const { posts } = state.result;

    return (
      <div className="w-full space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
                 <CardHeader>
                    <CardTitle>Trust Distribution</CardTitle>
                    <CardDescription>A summary of the analyzed posts by trust level.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
                        <PieChart>
                            <ChartTooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
                            <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={60}>
                                {chartData.map((entry) => (
                                    <Cell key={entry.name} fill={entry.fill} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ChartContainer>
                </CardContent>
            </Card>
             <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Scanned Posts</CardTitle>
                    <CardDescription>Found {posts.length} trending posts. Review the analysis below.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 max-h-[60vh] overflow-y-auto pr-3">
                   {posts.map((post, index) => {
                       const { level, color, Icon } = getScoreInfo(post.trustScore);
                       return (
                           <Card key={index} className="bg-background/50">
                               <CardHeader className="flex flex-row items-start gap-4 pb-4">
                                   <Avatar>
                                       <AvatarImage src={post.avatarUrl} alt={post.author} data-ai-hint="person avatar" />
                                       <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                                   </Avatar>
                                   <div className='flex-1'>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className='font-semibold'>{post.author}</p>
                                                <p className='text-sm text-muted-foreground'>{post.username}</p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {getSocialIcon(post.source)}
                                                <Link href={post.url} target="_blank" rel="noopener noreferrer">
                                                    <ExternalLink className="h-4 w-4 text-muted-foreground hover:text-primary" />
                                                </Link>
                                            </div>
                                        </div>
                                   </div>
                               </CardHeader>
                               <CardContent className="space-y-3">
                                    <p className="text-sm text-foreground">{post.content}</p>
                                    <Badge variant={level === 'Low Trust' ? 'destructive' : 'secondary'} className={level === 'High Trust' ? 'bg-green-500/20 text-green-400 border-green-500/30' : level === 'Medium Trust' ? 'bg-orange-400/20 text-orange-400 border-orange-500/30' : ''}>
                                        <Icon className={`mr-2 h-4 w-4 ${color}`} />
                                        {level} ({(post.trustScore * 100).toFixed(0)}%)
                                    </Badge>
                                    <p className="text-xs text-muted-foreground font-mono bg-secondary p-2 rounded-md">{post.analysis}</p>
                               </CardContent>
                           </Card>
                       )
                   })}
                </CardContent>
            </Card>
        </div>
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
              placeholder="e.g. 'election integrity', 'crypto news'"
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
