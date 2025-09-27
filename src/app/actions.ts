'use server';

import {
  aiPoseFeedback,
  AiPoseFeedbackInput,
  AiPoseFeedbackOutput,
} from '@/ai/flows/ai-pose-feedback';
import {
  generateChoreography,
  ChoreographyInput,
  ChoreographyOutput,
} from '@/ai/flows/ai-choreography-suggestion';

export async function getPoseFeedback(
  input: AiPoseFeedbackInput
): Promise<AiPoseFeedbackOutput> {
  return await aiPoseFeedback(input);
}

export async function getChoreography(
  input: ChoreographyInput
): Promise<ChoreographyOutput> {
  return await generateChoreography(input);
}
