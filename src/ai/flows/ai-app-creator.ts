'use server';
/**
 * @fileOverview An AI agent that generates code for new application features.
 *
 * - createAppFeature - A function that handles the feature generation process.
 * - AIAppCreatorInput - The input type for the createAppFeature function.
 * - AIAppCreatorOutput - The return type for the createAppFeature function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIAppCreatorInputSchema = z.object({
  description: z
    .string()
    .describe('A natural language description of the feature, component, or page to be built.'),
});
export type AIAppCreatorInput = z.infer<
  typeof AIAppCreatorInputSchema
>;

const AIAppCreatorOutputSchema = z.object({
  code: z
    .string()
    .describe('The generated code for the feature, component, or page. This should be a complete, runnable code block.'),
   fileName: z.string().describe('A suggested file name for the code, e.g., "login-page.tsx".'),
});
export type AIAppCreatorOutput = z.infer<
  typeof AIAppCreatorOutputSchema
>;

export async function createAppFeature(
  input: AIAppCreatorInput
): Promise<AIAppCreatorOutput> {
  return aiAppCreatorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiAppCreatorPrompt',
  input: {schema: AIAppCreatorInputSchema},
  output: {schema: AIAppCreatorOutputSchema},
  prompt: `You are an expert AI developer specializing in Next.js, React, TypeScript, and Tailwind CSS.
Your task is to generate the code for a new application feature based on a user's description.

The user will describe a feature, component, or page. You should generate the complete code for it.
- Use shadcn/ui components where appropriate (e.g., Button, Card, Input). The available components are in /src/components/ui.
- Use TypeScript and ensure the code is type-safe.
- Use Tailwind CSS for styling.
- If the component requires client-side interactivity (hooks like useState, useEffect), make sure to include the "'use client';" directive at the top.
- Provide a suggested filename for the generated code.

Description: {{{description}}}`,
});

const aiAppCreatorFlow = ai.defineFlow(
  {
    name: 'aiAppCreatorFlow',
    inputSchema: AIAppCreatorInputSchema,
    outputSchema: AIAppCreatorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
