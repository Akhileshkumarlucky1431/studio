'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bot, Sparkles, Wand2, Clipboard } from 'lucide-react';

import { getAICreatedApp } from '@/app/actions';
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
  description: z.string().min(10, 'Please provide a more detailed description of the feature.'),
});

type FormValues = z.infer<typeof formSchema>;
type AIResponse = {
  code: string;
  fileName: string;
};

export default function AiAppCreator() {
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<AIResponse | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setAiResponse(null);
    const result = await getAICreatedApp({ description: data.description });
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

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to clipboard!',
    });
  };

  return (
    <div className="flex h-full p-2 gap-4">
      <div className="w-1/2">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 h-full flex flex-col">
            <h3 className="text-lg font-medium font-headline flex items-center gap-2">
              <Wand2 className="w-5 h-5" />
              AI App Creator
            </h3>
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem className="flex-grow flex flex-col">
                  <FormLabel>Feature Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe the feature, component, or page you want to build. For example: 'A login form with email and password fields, and a submit button.'"
                      className="flex-grow resize-none font-code text-xs"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? 'Generating...' : 'Generate Feature'}
              <Sparkles className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </Form>
      </div>
      <div className="w-1/2">
        <ScrollArea className="h-full">
          <Card className="h-full bg-secondary/30">
            <CardContent className="p-4 relative">
              {isLoading && (
                <div className="flex items-center justify-center h-full">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Bot className="w-6 h-6 animate-pulse" />
                    <span>AI is creating...</span>
                  </div>
                </div>
              )}
              {aiResponse && (
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-muted-foreground text-xs font-code">Suggested filename: {aiResponse.fileName}</p>
                    <Button variant="ghost" size="sm" onClick={() => copyToClipboard(aiResponse.code)}>
                      <Clipboard className="mr-2 h-4 w-4" />
                      Copy
                    </Button>
                  </div>
                  <div className="bg-background rounded-md p-4 font-code text-xs overflow-x-auto">
                    <pre><code>{aiResponse.code}</code></pre>
                  </div>
                </div>
              )}
              {!isLoading && !aiResponse && (
                <div className="flex items-center justify-center h-48 text-center text-muted-foreground">
                  <p>Your AI-generated feature will appear here.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </ScrollArea>
      </div>
    </div>
  );
}
