'use server';
/**
 * @fileOverview An AI agent that generates code snippets based on natural language descriptions.
 *
 * - generateCodeSnippet - A function that handles the code snippet generation process.
 * - AICodeSnippetGeneratorInput - The input type for the generateCodeSnippet function.
 * - AICodeSnippetGeneratorOutput - The return type for the generateCodeSnippet function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AICodeSnippetGeneratorInputSchema = z.object({
  description: z
    .string()
    .describe('A natural language description of the coding task or functionality.'),
});
export type AICodeSnippetGeneratorInput = z.infer<
  typeof AICodeSnippetGeneratorInputSchema
>;

const AICodeSnippetGeneratorOutputSchema = z.object({
  codeSnippet: z
    .string()
    .describe('The generated code snippet or function template.'),
});
export type AICodeSnippetGeneratorOutput = z.infer<
  typeof AICodeSnippetGeneratorOutputSchema
>;

export async function generateCodeSnippet(
  input: AICodeSnippetGeneratorInput
): Promise<AICodeSnippetGeneratorOutput> {
  return aiCodeSnippetGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCodeSnippetGeneratorPrompt',
  input: {schema: AICodeSnippetGeneratorInputSchema},
  output: {schema: AICodeSnippetGeneratorOutputSchema},
  prompt: `You are an AI assistant specialized in generating code snippets.

Given a description of a coding task or functionality, generate a relevant code snippet or function template.
Focus on producing functional and clear code.

Description: {{{description}}}`,
});

const aiCodeSnippetGeneratorFlow = ai.defineFlow(
  {
    name: 'aiCodeSnippetGeneratorFlow',
    inputSchema: AICodeSnippetGeneratorInputSchema,
    outputSchema: AICodeSnippetGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
