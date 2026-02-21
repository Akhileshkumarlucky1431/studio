'use client';

import { useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Folder, FolderOpen, File as FileIcon } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { fileSystemData, type FileSystemNode, type File } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

type FileExplorerProps = {
  onFileSelect: (file: File) => void;
  activeFile: File | null;
};

const Node = ({
  node,
  onFileSelect,
  activeFile,
  level = 0,
}: {
  node: FileSystemNode;
  onFileSelect: (file: File) => void;
  activeFile: File | null;
  level?: number;
}) => {
  const [isOpen, setIsOpen] = useState(level < 2);

  if (node.type === 'folder') {
    return (
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger
          className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-left hover:bg-secondary"
          style={{ paddingLeft: `${level * 1.25 + 0.5}rem` }}
        >
          {isOpen ? (
            <FolderOpen className="h-4 w-4 flex-shrink-0" />
          ) : (
            <Folder className="h-4 w-4 flex-shrink-0" />
          )}
          <span>{node.name}</span>
        </CollapsibleTrigger>
        <CollapsibleContent>
          {node.children.map((child) => (
            <Node
              key={child.id}
              node={child}
              onFileSelect={onFileSelect}
              activeFile={activeFile}
              level={level + 1}
            />
          ))}
        </CollapsibleContent>
      </Collapsible>
    );
  }

  return (
    <button
      onClick={() => onFileSelect(node)}
      className={cn(
        'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-left',
        'hover:bg-secondary',
        activeFile?.id === node.id ? 'bg-primary/20 text-primary-foreground' : ''
      )}
      style={{ paddingLeft: `${level * 1.25 + 0.5}rem` }}
    >
      <FileIcon className="h-4 w-4 flex-shrink-0" />
      <span>{node.name}</span>
    </button>
  );
};

export default function FileExplorer({ onFileSelect, activeFile }: FileExplorerProps) {
  return (
    <aside className="w-64 flex-shrink-0 border-r bg-secondary/30 p-2">
      <div className="px-2 py-1 mb-2">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Files
        </h2>
      </div>
      <ScrollArea className="h-full">
        <Node node={fileSystemData} onFileSelect={onFileSelect} activeFile={activeFile} />
      </ScrollArea>
    </aside>
  );
}
