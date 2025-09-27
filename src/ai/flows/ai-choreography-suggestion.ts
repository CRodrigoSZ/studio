// This is a server-side file.
'use server';

/**
 * @fileOverview Generates custom dance steps based on user-provided constraints like style, BPM, skill level, and duration.
 *
 * @function generateChoreography - Generates dance steps based on the given constraints.
 * @typedef {object} ChoreographyInput - Input parameters for generating choreography.
 * @typedef {object} ChoreographyOutput - Output containing the generated dance steps.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChoreographyInputSchema = z.object({
  style: z.string().describe('The dance style (e.g., ballet, hip-hop, contemporary).'),
  bpm: z.number().int().positive().describe('The beats per minute of the music.'),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced']).describe('The skill level of the dancer.'),
  duration: z.number().int().positive().describe('The desired duration of the choreography in seconds.'),
});

export type ChoreographyInput = z.infer<typeof ChoreographyInputSchema>;

const ChoreographyOutputSchema = z.object({
  steps: z.array(z.string()).describe('An array of dance steps for the choreography.'),
});

export type ChoreographyOutput = z.infer<typeof ChoreographyOutputSchema>;

export async function generateChoreography(input: ChoreographyInput): Promise<ChoreographyOutput> {
  return generateChoreographyFlow(input);
}

const choreographyPrompt = ai.definePrompt({
  name: 'choreographyPrompt',
  input: {schema: ChoreographyInputSchema},
  output: {schema: ChoreographyOutputSchema},
  prompt: `You are a professional choreographer. Generate a series of dance steps for a routine, given the following constraints:

Dance Style: {{{style}}}
Beats Per Minute: {{{bpm}}}
Skill Level: {{{skillLevel}}}
Duration: {{{duration}}} seconds

Output the steps as a numbered list, with each step being a short description of a dance move.

Example Output:
1. Plié in first position
2. Relevé in second position
3. ...and so on.

Steps:
`,
});

const generateChoreographyFlow = ai.defineFlow(
  {
    name: 'generateChoreographyFlow',
    inputSchema: ChoreographyInputSchema,
    outputSchema: ChoreographyOutputSchema,
  },
  async input => {
    const {output} = await choreographyPrompt(input);
    return output!;
  }
);
