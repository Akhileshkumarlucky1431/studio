'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bot, Sparkles } from 'lucide-react';

import { getAIDebuggingSuggestion } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  consoleOutput: z.string().min(10, 'Please provide more detailed console output.'),
  errorLogs: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;
type AIResponse = {
  explanation: string;
  solutions: string[];
};

export default function AiDebugger() {
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<AIResponse | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      consoleOutput: '',
      errorLogs: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setAiResponse(null);
    const result = await getAIDebuggingSuggestion(data);
    setIsLoading(false);

    if (result.success && result.data) {
      setAiResponse(result.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
  };

  return (
    <div className="flex h-full p-2 gap-4">
      <div className="w-1/2">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 h-full flex flex-col">
            <h3 className="text-lg font-medium font-headline flex items-center gap-2">
              <Bot className="w-5 h-5" />
              AI Debugging Assistant
            </h3>
            <FormField
              control={form.control}
              name="consoleOutput"
              render={({ field }) => (
                <FormItem className="flex-grow flex flex-col">
                  <FormLabel>Console Output / Build Errors</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Paste your full console output or build errors here..."
                      className="flex-grow resize-none font-code text-xs"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? 'Analyzing...' : 'Analyze and Suggest Solutions'}
              <Sparkles className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </Form>
      </div>
      <div className="w-1/2">
        <ScrollArea className="h-full">
          <Card className="h-full bg-secondary/30">
            <CardContent className="p-4">
              {isLoading && (
                <div className="flex items-center justify-center h-full">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Bot className="w-6 h-6 animate-pulse" />
                    <span>AI is thinking...</span>
                  </div>
                </div>
              )}
              {aiResponse && (
                <div className="space-y-6 text-sm">
                  <div>
                    <h4 className="font-bold text-base mb-2 font-headline">Explanation</h4>
                    <p className="whitespace-pre-wrap leading-relaxed">{aiResponse.explanation}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-base mb-2 font-headline">Suggested Solutions</h4>
                    <ul className="space-y-4">
                      {aiResponse.solutions.map((solution, index) => (
                        <li key={index} className="border-l-2 border-primary pl-4 py-1 bg-background/50 rounded-r-md">
                          <p className="whitespace-pre-wrap leading-relaxed">{solution}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
              {!isLoading && !aiResponse && (
                <div className="flex items-center justify-center h-48 text-center text-muted-foreground">
                  <p>Your AI-powered analysis will appear here.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </ScrollArea>
      </div>
    </div>
  );
}
