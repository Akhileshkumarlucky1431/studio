
'use server';

import { aiDebuggingAssistant, AIDebuggingAssistantInput } from '@/ai/flows/ai-debugging-assistant';
import { createAppFeature, AIAppCreatorInput } from '@/ai/flows/ai-app-creator';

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

export async function getAICreatedApp(input: AIAppCreatorInput) {
  try {
    const result = await createAppFeature(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to create app feature: ${errorMessage}` };
  }
}
