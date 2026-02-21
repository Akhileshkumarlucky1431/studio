'use server';
/**
 * @fileOverview An AI agent that analyzes console output and error logs to explain problems and suggest solutions.
 *
 * - aiDebuggingAssistant - A function that handles the AI debugging assistant process.
 * - AIDebuggingAssistantInput - The input type for the aiDebuggingAssistant function.
 * - AIDebuggingAssistantOutput - The return type for the aiDebuggingAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIDebuggingAssistantInputSchema = z.object({
  consoleOutput: z
    .string()
    .describe('The full console output, including build errors or runtime logs.'),
  errorLogs: z
    .string()
    .optional()
    .describe('Specific detailed error logs, if available, supplementing the console output.'),
});
export type AIDebuggingAssistantInput = z.infer<
  typeof AIDebuggingAssistantInputSchema
>;

const AIDebuggingAssistantOutputSchema = z.object({
  explanation: z.string().describe('A detailed explanation of the identified problem.'),
  solutions: z
    .array(z.string())
    .describe('A list of concrete steps or code corrections to resolve the issue.'),
});
export type AIDebuggingAssistantOutput = z.infer<
  typeof AIDebuggingAssistantOutputSchema
>;

export async function aiDebuggingAssistant(
  input: AIDebuggingAssistantInput
): Promise<AIDebuggingAssistantOutput> {
  return aiDebuggingAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiDebuggingAssistantPrompt',
  input: {schema: AIDebuggingAssistantInputSchema},
  output: {schema: AIDebuggingAssistantOutputSchema},
  prompt: `You are an expert software debugger and problem solver. Your task is to analyze provided console output and error logs to identify application build failures or runtime errors.

First, provide a clear and concise explanation of the root cause of the problem.

Second, list concrete, actionable steps or code corrections to resolve the identified issue. Present these solutions as a numbered list.

Console Output:
"""{{{consoleOutput}}}"""

{{#if errorLogs}}
Error Logs:
"""{{{errorLogs}}}"""
{{/if}}
`,
});

const aiDebuggingAssistantFlow = ai.defineFlow(
  {
    name: 'aiDebuggingAssistantFlow',
    inputSchema: AIDebuggingAssistantInputSchema,
    outputSchema: AIDebuggingAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
