'use server';

/**
 * @fileOverview A professional career guidance AI agent.
 *
 * - professionalCareerGuidance - A function that provides professional career advice.
 * - ProfessionalCareerGuidanceInput - The input type for the professionalCareerGuidance function.
 * - ProfessionalCareerGuidanceOutput - The return type for the professionalCareerGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProfessionalCareerGuidanceInputSchema = z.object({
  query: z.string().describe('The career-related question or topic.'),
});
export type ProfessionalCareerGuidanceInput = z.infer<
  typeof ProfessionalCareerGuidanceInputSchema
>;

const ProfessionalCareerGuidanceOutputSchema = z.object({
  advice: z.string().describe('The professional career advice.'),
});
export type ProfessionalCareerGuidanceOutput = z.infer<
  typeof ProfessionalCareerGuidanceOutputSchema
>;

export async function professionalCareerGuidance(
  input: ProfessionalCareerGuidanceInput
): Promise<ProfessionalCareerGuidanceOutput> {
  return professionalCareerGuidanceFlow(input);
}

const getCareerStatistics = ai.defineTool(
  {
    name: 'getCareerStatistics',
    description: 'Returns career statistics for a given career.',
    inputSchema: z.object({
      career: z.string().describe('The name of the career.'),
    }),
    outputSchema: z.string(),
  },
  async input => {
    // TODO: Implement the logic to fetch career statistics from online sources
    // For now, return a placeholder
    return `Placeholder: Statistics for ${input.career} not available.`;
  }
);

const prompt = ai.definePrompt({
  name: 'professionalCareerGuidancePrompt',
  tools: [getCareerStatistics],
  input: {schema: ProfessionalCareerGuidanceInputSchema},
  output: {schema: ProfessionalCareerGuidanceOutputSchema},
  prompt: `You are a professional career advisor. Use the available tools to answer the student's questions.

  Question: {{{query}}}
  `,
  system: `If the user's question asks about career statistics, use the getCareerStatistics tool to get the current statistics for the career and include it in your answer.`,
});

const professionalCareerGuidanceFlow = ai.defineFlow(
  {
    name: 'professionalCareerGuidanceFlow',
    inputSchema: ProfessionalCareerGuidanceInputSchema,
    outputSchema: ProfessionalCareerGuidanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
