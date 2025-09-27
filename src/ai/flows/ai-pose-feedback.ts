'use server';

/**
 * @fileOverview AI pose feedback flow for ballet routines.
 *
 * - aiPoseFeedback - A function that handles the pose feedback process.
 * - AiPoseFeedbackInput - The input type for the aiPoseFeedback function.
 * - AiPoseFeedbackOutput - The return type for the aiPoseFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPoseFeedbackInputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      "A video of a ballet routine, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AiPoseFeedbackInput = z.infer<typeof AiPoseFeedbackInputSchema>;

const AiPoseFeedbackOutputSchema = z.object({
  feedback: z.string().describe('AI-generated feedback on the ballet routine.'),
});
export type AiPoseFeedbackOutput = z.infer<typeof AiPoseFeedbackOutputSchema>;

export async function aiPoseFeedback(input: AiPoseFeedbackInput): Promise<AiPoseFeedbackOutput> {
  return aiPoseFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoseFeedbackPrompt',
  input: {schema: AiPoseFeedbackInputSchema},
  output: {schema: AiPoseFeedbackOutputSchema},
  prompt: `You are an expert ballet instructor. You will provide feedback on a ballet routine based on the uploaded video.

Analyze the following video and provide detailed feedback on the dancer's posture, technique, and overall performance. Focus on areas where they can improve their form and prevent injuries.

Video: {{media url=videoDataUri}}`,
});

const aiPoseFeedbackFlow = ai.defineFlow(
  {
    name: 'aiPoseFeedbackFlow',
    inputSchema: AiPoseFeedbackInputSchema,
    outputSchema: AiPoseFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
