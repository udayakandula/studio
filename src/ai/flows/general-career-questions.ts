'use server';

/**
 * @fileOverview Answers general questions about different career options and educational paths.
 *
 * - generalCareerQuestions - A function that handles answering general career questions.
 * - GeneralCareerQuestionsInput - The input type for the generalCareerQuestions function.
 * - GeneralCareerQuestionsOutput - The return type for the generalCareerQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneralCareerQuestionsInputSchema = z.object({
  query: z.string().describe('The question about career options or educational paths.'),
});
export type GeneralCareerQuestionsInput = z.infer<typeof GeneralCareerQuestionsInputSchema>;

const GeneralCareerQuestionsOutputSchema = z.object({
  answer: z.string().describe('The answer to the career or education question.'),
});
export type GeneralCareerQuestionsOutput = z.infer<typeof GeneralCareerQuestionsOutputSchema>;

export async function generalCareerQuestions(input: GeneralCareerQuestionsInput): Promise<GeneralCareerQuestionsOutput> {
  return generalCareerQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generalCareerQuestionsPrompt',
  input: {schema: GeneralCareerQuestionsInputSchema},
  output: {schema: GeneralCareerQuestionsOutputSchema},
  prompt: `You are a helpful chatbot assisting students with general questions about career options and educational paths.

  Question: {{{query}}}
  Answer:`,
});

const generalCareerQuestionsFlow = ai.defineFlow(
  {
    name: 'generalCareerQuestionsFlow',
    inputSchema: GeneralCareerQuestionsInputSchema,
    outputSchema: GeneralCareerQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
