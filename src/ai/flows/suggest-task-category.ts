// src/ai/flows/suggest-task-category.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow that suggests a category for a task based on its description.
 *
 * - suggestTaskCategory - A function that takes a task description as input and returns a suggested category.
 * - SuggestTaskCategoryInput - The input type for the suggestTaskCategory function.
 * - SuggestTaskCategoryOutput - The return type for the suggestTaskCategory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTaskCategoryInputSchema = z.object({
  taskDescription: z
    .string()
    .describe('The description of the task for which a category is to be suggested.'),
});
export type SuggestTaskCategoryInput = z.infer<typeof SuggestTaskCategoryInputSchema>;

const SuggestTaskCategoryOutputSchema = z.object({
  suggestedCategory: z.string().describe('The suggested category for the task.'),
});
export type SuggestTaskCategoryOutput = z.infer<typeof SuggestTaskCategoryOutputSchema>;

export async function suggestTaskCategory(input: SuggestTaskCategoryInput): Promise<SuggestTaskCategoryOutput> {
  return suggestTaskCategoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTaskCategoryPrompt',
  input: {schema: SuggestTaskCategoryInputSchema},
  output: {schema: SuggestTaskCategoryOutputSchema},
  prompt: `Given the following task description, suggest a category for it. The category should be a single word or short phrase.

Task Description: {{{taskDescription}}}

Suggested Category:`,
});

const suggestTaskCategoryFlow = ai.defineFlow(
  {
    name: 'suggestTaskCategoryFlow',
    inputSchema: SuggestTaskCategoryInputSchema,
    outputSchema: SuggestTaskCategoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
