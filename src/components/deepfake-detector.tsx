'use client';

import { useState, useRef, useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import Image from 'next/image';
import { handleDeepfakeAnalysis } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Loader2, ShieldAlert, ShieldCheck, Upload, Sparkles, RefreshCcw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

const initialState = {
  result: null,
  error: null,
};

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending || disabled} size="lg" className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Analyze Media
        </>
      )}
    </Button>
  );
}

export function DeepfakeDetector() {
  const [state, formAction] = useActionState(handleDeepfakeAnalysis, initialState);
  const { toast } = useToast();
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [formKey, setFormKey] = useState(Date.now());
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Analysis Error",
        description: state.error,
      });
    }
  }, [state.error, toast]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        setPreview('video'); // Special value for video
      }
    } else {
      setFileName(null);
      setPreview(null);
    }
  };

  const handleReset = () => {
    setFormKey(Date.now());
    setPreview(null);
    setFileName(null);
    if(fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    // Also reset the form state
    state.result = null;
    state.error = null;
  }

  if (state.result) {
    const { isDeepfake, confidence, report } = state.result;
    const confidencePercent = Math.round(confidence * 100);

    return (
      <Card className="w-full shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
        <CardHeader>
          <div className="flex items-center gap-4">
            {isDeepfake ? <ShieldAlert className="h-10 w-10 text-destructive" /> : <ShieldCheck className="h-10 w-10 text-green-500" />}
            <div>
              <CardTitle className="text-2xl">Analysis Complete</CardTitle>
              <CardDescription>Review the results of the deepfake detection analysis below.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-background/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Verdict</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge variant={isDeepfake ? "destructive" : "default"} className={`${!isDeepfake && "bg-green-500/20 text-green-400 border-green-500/30 hover:bg-green-500/30"} text-lg`}>
                  {isDeepfake ? 'Potential Deepfake' : 'Likely Authentic'}
                </Badge>
              </CardContent>
            </Card>
            <Card className="bg-background/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Confidence Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{confidencePercent}%</div>
                <Progress value={confidencePercent} className="mt-2 h-3" indicatorClassName={isDeepfake ? 'bg-destructive' : 'bg-green-500'} />
              </CardContent>
            </Card>
          </div>
          <Card className="bg-background/50">
            <CardHeader>
              <CardTitle>Detailed Report</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap font-mono">{report}</p>
            </CardContent>
          </Card>
          <div className="space-y-2">
            <Button onClick={handleReset} variant="outline" size="lg" className="w-full">
                <RefreshCcw className="mr-2 h-4 w-4" />
                Analyze Another File
            </Button>
            <div className="text-center text-sm text-muted-foreground">
                Think this result is incorrect? <Button variant="link" asChild className="p-0 h-auto"><Link href="/feedback">Let us know</Link></Button>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div key={formKey} className="w-full">
        <form action={formAction} className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-center w-full">
              <label htmlFor="media-upload" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-primary/30 rounded-lg cursor-pointer bg-card hover:bg-secondary/80 transition-colors relative group">
                {preview === 'video' ? (
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mb-3 text-primary" viewBox="0 0 24 24" fill="currentColor"><path d="M10 16.5v-9l6 4.5z"></path><path d="M20 4.4v15.2a2 2 0 0 1-2.2 2H6.2a2 2 0 0 1-2.2-2V4.4a2 2 0 0 1 2.2-2h11.6a2 2 0 0 1 2.2 2zM18 6H6v12h12V6z"></path></svg>
                      <p className="font-semibold text-primary">Video file selected</p>
                      <p className="text-xs text-muted-foreground mt-1">{fileName}</p>
                  </div>
                ) : preview ? (
                  <Image src={preview} alt="File preview" layout="fill" objectFit="contain" className="rounded-lg p-2" data-ai-hint="media analysis" />
                ) : (
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-10 h-10 mb-3 text-muted-foreground transition-transform group-hover:scale-110" />
                    <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold text-primary">Click to upload</span> or drag and drop</p>
                    <p className="text-xs text-muted-foreground">Image or Video (MAX. 50MB)</p>
                  </div>
                )}
                {fileName && !preview && <p className="text-xs text-accent-foreground mt-2">{fileName}</p>}
                <Input id="media-upload" name="media" type="file" className="hidden" onChange={handleFileChange} accept="image/*,video/*" ref={fileInputRef} />
              </label>
            </div>
          </div>
          <div className="flex justify-end">
            <SubmitButton disabled={!fileName} />
          </div>
        </form>
    </div>
  );
}
