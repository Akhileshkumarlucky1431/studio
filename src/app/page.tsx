'use client';

import { useState } from 'react';
import type { File } from '@/lib/mock-data';
import { fileSystemData } from '@/lib/mock-data';
import AppHeader from '@/components/app-header';
import FileExplorer from '@/components/file-explorer';
import CodeEditor from '@/components/code-editor';
import DevicePreview from '@/components/device-preview';
import StatusPanel from '@/components/status-panel';

export default function Home() {
  const [activeFile, setActiveFile] = useState<File | null>(() => {
    // Find and set the initial active file to App.tsx
    const srcFolder = fileSystemData.children.find(
      (node) => node.type === 'folder' && node.name === 'src'
    );
    if (srcFolder && srcFolder.type === 'folder') {
      const appFile = srcFolder.children.find(
        (node) => node.type === 'file' && node.name === 'App.tsx'
      );
      if (appFile && appFile.type === 'file') {
        return appFile;
      }
    }
    return null;
  });
  const [fileContents, setFileContents] = useState<{ [key: string]: string }>(
    {}
  );

  const handleFileSelect = (file: File) => {
    setActiveFile(file);
  };

  const handleContentChange = (fileId: string, content: string) => {
    setFileContents((prev) => ({ ...prev, [fileId]: content }));
  };

  const currentContent =
    activeFile && fileContents[activeFile.id] !== undefined
      ? fileContents[activeFile.id]
      : activeFile?.content;

  return (
    <div className="flex h-screen w-full flex-col bg-background font-body">
      <AppHeader />
      <div className="flex flex-1 overflow-hidden">
        <FileExplorer onFileSelect={handleFileSelect} activeFile={activeFile} />
        <main className="flex flex-1 flex-col overflow-hidden">
          <div className="flex flex-1 overflow-hidden">
            <div className="flex-1 flex flex-col min-w-0">
              <CodeEditor
                file={activeFile}
                content={currentContent}
                onContentChange={handleContentChange}
              />
            </div>
            <div className="hidden w-[420px] flex-shrink-0 border-l bg-secondary/30 p-4 lg:flex lg:flex-col">
              <DevicePreview />
            </div>
          </div>
          <StatusPanel />
        </main>
      </div>
    </div>
  );
}
