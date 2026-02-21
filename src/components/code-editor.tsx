'use client';

import { FileCode } from 'lucide-react';
import type { File } from '@/lib/mock-data';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { useEffect, useState } from 'react';

type CodeEditorProps = {
  file: File | null;
  content: string | undefined;
  onContentChange: (fileId: string, content: string) => void;
};

const LineNumbers = ({ content }: { content: string }) => {
  const [lineCount, setLineCount] = useState(1);

  useEffect(() => {
    const count = content ? content.split('\n').length : 1;
    setLineCount(count);
  }, [content]);

  return (
    <div className="text-right pr-4 text-muted-foreground select-none font-code text-xs pt-3">
      {Array.from({ length: lineCount }, (_, i) => (
        <div key={i}>{i + 1}</div>
      ))}
    </div>
  );
};

export default function CodeEditor({ file, content, onContentChange }: CodeEditorProps) {
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (file) {
      onContentChange(file.id, e.target.value);
    }
  };
  
  return (
    <Card className="flex-1 flex flex-col m-2 rounded-lg border-0 shadow-none bg-secondary/20">
      <div className="flex-shrink-0 border-b">
        {file ? (
          <div className="inline-flex items-center gap-2 px-4 py-2 border-b-2 border-primary bg-background text-sm font-medium">
            <FileCode className="h-4 w-4" />
            <span>{file.name}</span>
          </div>
        ) : (
          <div className="px-4 py-2 text-sm text-muted-foreground">
            Select a file to start editing
          </div>
        )}
      </div>
      <CardContent className="p-0 flex-1 flex overflow-hidden">
        {file ? (
          <ScrollArea className="w-full h-full">
             <div className="flex">
              <LineNumbers content={content || ''} />
              <Textarea
                key={file.id}
                value={content}
                onChange={handleTextChange}
                className="flex-1 resize-none border-0 rounded-none bg-transparent focus-visible:ring-0 font-code text-sm leading-relaxed tracking-wider h-full"
                style={{minHeight: '100%'}}
                placeholder="Start typing your code here..."
              />
            </div>
          </ScrollArea>
        ) : (
          <div className="flex items-center justify-center w-full h-full text-muted-foreground">
            <p>No file selected</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
