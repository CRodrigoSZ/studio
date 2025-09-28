"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { getPoseFeedback } from '@/app/actions';
import { Loader2, Upload, FileVideo, CheckCircle } from 'lucide-react';

export function PoseFeedback() {
  const [file, setFile] = useState<File | null>(null);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 10 * 1024 * 1024) { // 10MB limit
        toast({
          variant: "destructive",
          title: "File too large",
          description: "Please upload a video smaller than 10MB.",
        });
        return;
      }
      setFile(selectedFile);
      setFeedback(null);
      const reader = new FileReader();
      reader.onload = (e) => {
        setVideoSrc(e.target?.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async () => {
    if (!file || !videoSrc) {
      toast({
        variant: "destructive",
        title: "No file selected",
        description: "Please select a video file to get feedback.",
      });
      return;
    }

    setIsLoading(true);
    setFeedback(null);

    try {
      const result = await getPoseFeedback({ videoDataUri: videoSrc });
      setFeedback(result.feedback);
    } catch (error) {
      console.error("Error getting pose feedback:", error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to get feedback from the AI. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full bg-card">
      <CardHeader>
        <CardTitle>AI Pose Analysis</CardTitle>
        <CardDescription>
          Upload a short video of your routine (max 10MB) to receive AI-generated feedback on your posture and technique.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <label htmlFor="video-upload" className="cursor-pointer inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2">
                 <Upload className="mr-2 h-4 w-4" /> Select Video
              </label>
              <Input id="video-upload" type="file" accept="video/*" onChange={handleFileChange} className="hidden" />
            </div>

            {file && (
              <div className="flex items-center gap-3 rounded-md border border-dashed p-3">
                 <FileVideo className="h-8 w-8 text-muted-foreground" />
                 <div className="text-sm">
                    <p className="font-semibold">{file.name}</p>
                    <p className="text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                 </div>
              </div>
            )}
            
            {videoSrc && (
                <div className="aspect-video w-full overflow-hidden rounded-lg border">
                    <video src={videoSrc} controls className="w-full h-full object-cover" />
                </div>
            )}

            <Button onClick={handleSubmit} disabled={isLoading || !file} className="w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {isLoading ? 'Analyzing...' : 'Get Feedback'}
            </Button>
          </div>

          <div className="rounded-lg border bg-background/50 p-4 space-y-4 min-h-[200px]">
            <h3 className="font-semibold">Feedback</h3>
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin mb-2" />
                <p>Analyzing your performance...</p>
              </div>
            )}
            {feedback && (
                <div className="prose prose-sm max-w-none text-foreground">
                    <p>{feedback}</p>
                </div>
            )}
            {!isLoading && !feedback && (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                    <p>Your feedback will appear here after analysis.</p>
                </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
