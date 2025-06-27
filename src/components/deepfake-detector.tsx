
'use client';

import { useState, useRef, useEffect } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import Image from 'next/image';
import { handleDeepfakeAnalysis } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Loader2, ShieldAlert, ShieldCheck, Upload, Sparkles, RefreshCcw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  result: null,
  error: null,
};

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending || disabled} className="w-full sm:w-auto">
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
  const [state, formAction] = useFormState(handleDeepfakeAnalysis, initialState);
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
        setPreview(URL.createObjectURL(file));
      } else {
        setPreview(null);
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
  }

  if (state.result) {
    const { isDeepfake, confidence, report } = state.result;
    const confidencePercent = Math.round(confidence * 100);

    return (
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Analysis Complete</CardTitle>
          <CardDescription>Review the results of the deepfake detection analysis below.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Verdict</CardTitle>
                {isDeepfake ? <ShieldAlert className="h-5 w-5 text-destructive" /> : <ShieldCheck className="h-5 w-5 text-green-600" />}
              </CardHeader>
              <CardContent>
                <Badge variant={isDeepfake ? "destructive" : "default"} className={`${!isDeepfake && "bg-green-600 hover:bg-green-700"} text-lg`}>
                  {isDeepfake ? 'Potential Deepfake' : 'Likely Authentic'}
                </Badge>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Confidence Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{confidencePercent}%</div>
                <Progress value={confidencePercent} className="mt-2" />
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Detailed Report</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{report}</p>
            </CardContent>
          </Card>
          <Button onClick={handleReset} variant="outline" className="w-full">
            <RefreshCcw className="mr-2 h-4 w-4" />
            Analyze Another File
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card key={formKey} className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Upload Media for Analysis</CardTitle>
        <CardDescription>Select an image or video file to check for manipulation.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="media-upload" className="block text-sm font-medium text-foreground">Media File</label>
            <div className="flex items-center justify-center w-full">
              <label htmlFor="media-upload" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-secondary/50 transition-colors">
                {preview ? (
                  <div className="relative w-full h-full">
                    <Image src={preview} alt="File preview" layout="fill" objectFit="contain" className="rounded-lg" data-ai-hint="media analysis" />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-10 h-10 mb-3 text-muted-foreground" />
                    <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold text-primary">Click to upload</span> or drag and drop</p>
                    <p className="text-xs text-muted-foreground">Image or Video (MAX. 50MB)</p>
                    {fileName && <p className="text-xs text-accent-foreground mt-2">{fileName}</p>}
                  </div>
                )}
                <Input id="media-upload" name="media" type="file" className="hidden" onChange={handleFileChange} accept="image/*,video/*" ref={fileInputRef} />
              </label>
            </div>
          </div>
          <SubmitButton disabled={!fileName} />
        </form>
      </CardContent>
    </Card>
  );
}
