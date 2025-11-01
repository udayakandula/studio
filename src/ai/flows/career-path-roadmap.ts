'use server';

/**
 * @fileOverview A career path roadmap AI agent.
 *
 * - careerPathRoadmap - A function that generates a career path roadmap.
 * - CareerPathRoadmapInput - The input type for the careerPathRoadmap function.
 * - CareerPathRoadmapOutput - The return type for the careerPathRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerPathRoadmapInputSchema = z.object({
  career: z.string().describe('The desired career.'),
  interests: z.array(z.string()).describe('A list of interests.'),
});
export type CareerPathRoadmapInput = z.infer<typeof CareerPathRoadmapInputSchema>;

const CareerPathRoadmapOutputSchema = z.object({
  roadmap: z.array(
    z.object({
      title: z.string().describe('The title of the roadmap step.'),
      description: z.string().describe('The description of the roadmap step.'),
      duration: z.string().describe('The estimated duration for the step.'),
    })
  ).describe('A list of steps in the career roadmap.'),
});
export type CareerPathRoadmapOutput = z.infer<typeof CareerPathRoadmapOutputSchema>;

export async function careerPathRoadmap(input: CareerPathRoadmapInput): Promise<CareerPathRoadmapOutput> {
  return careerPathRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerPathRoadmapPrompt',
  input: {schema: CareerPathRoadmapInputSchema},
  output: {schema: CareerPathRoadmapOutputSchema},
  prompt: `You are a career advisor. Generate a 4-step roadmap for a student interested in pursuing a career in {{{career}}} with interests in {{{interests}}}.

  Provide a title, description, and estimated duration for each step. Ensure you always return exactly 4 steps. The output should be a JSON object with a "roadmap" array.`,
});

const careerPathRoadmapFlow = ai.defineFlow(
  {
    name: 'careerPathRoadmapFlow',
    inputSchema: CareerPathRoadmapInputSchema,
    outputSchema: CareerPathRoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
