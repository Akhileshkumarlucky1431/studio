
'use server';

import { aiDebuggingAssistant, AIDebuggingAssistantInput } from '@/ai/flows/ai-debugging-assistant';

export async function getAIDebuggingSuggestion(input: AIDebuggingAssistantInput) {
  try {
    const result = await aiDebuggingAssistant(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to get AI suggestion: ${errorMessage}` };
  }
}
