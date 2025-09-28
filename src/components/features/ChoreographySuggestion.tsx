"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { getChoreography } from '@/app/actions';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  style: z.string().min(1, 'Style is required'),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  bpm: z.coerce.number().min(40, 'BPM must be at least 40').max(200, 'BPM must be at most 200'),
  duration: z.coerce.number().min(10, 'Duration must be at least 10s').max(120, 'Duration must be at most 120s'),
});

type FormValues = z.infer<typeof formSchema>;

export function ChoreographySuggestion() {
  const [isLoading, setIsLoading] = useState(false);
  const [steps, setSteps] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      style: 'ballet',
      skillLevel: 'intermediate',
      bpm: 120,
      duration: 30,
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setSteps([]);
    try {
      const result = await getChoreography(values);
      setSteps(result.steps);
    } catch (error) {
      console.error("Error generating choreography:", error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to generate choreography. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full bg-card">
      <CardHeader>
        <CardTitle>AI Choreography Helper</CardTitle>
        <CardDescription>
          Provide some constraints and let our AI generate a unique dance sequence for you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-2">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="style"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dance Style</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Ballet, Contemporary, Hip-hop" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="skillLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Skill Level</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a skill level" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="bpm"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>BPM</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="120" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Duration (s)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="30" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Choreography
              </Button>
            </form>
          </Form>

          <div className="rounded-lg border bg-background/50 p-4 space-y-2 min-h-[200px]">
             <h3 className="font-semibold">Generated Steps</h3>
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin mb-2" />
                <p>Creating your routine...</p>
              </div>
            )}
            {steps.length > 0 && (
                <ol className="list-decimal list-inside space-y-2 text-sm text-foreground">
                    {steps.map((step, index) => (
                        <li key={index} className="animate-in fade-in-0 duration-500" style={{animationDelay: `${index * 100}ms`}}>{step}</li>
                    ))}
                </ol>
            )}
             {!isLoading && steps.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                    <p>Your generated choreography will appear here.</p>
                </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
