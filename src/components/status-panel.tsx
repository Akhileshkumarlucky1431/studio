'use client';

import { Terminal, Bug, Bot, Wand2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AiDebugger from '@/components/ai-debugger';
import AiAppCreator from '@/components/ai-app-creator';

const TerminalTab = () => (
  <div className="h-full bg-black font-code text-sm text-white p-4">
    <p><span className="text-green-400">user@ucoder</span>:<span className="text-blue-400">~</span>$ npm start</p>
    <p className="mt-2 text-gray-400">Starting development server...</p>
    <p className="text-gray-400">Compiled successfully!</p>
    <p className="mt-2">You can now view u-coder-app in the browser.</p>
    <p className="mt-2">  Local:            http://localhost:3000</p>
    <p>  On Your Network:  http://192.168.1.10:3000</p>
    <p className="mt-2">Note that the development build is not optimized.</p>
    <p>To create a production build, use <span className="text-cyan-400">npm run build</span>.</p>
    <div className="flex items-center mt-4">
      <span className="text-green-400">user@ucoder</span>:<span className="text-blue-400">~</span>$&nbsp;
      <span className="w-2 h-4 bg-white animate-pulse"></span>
    </div>
  </div>
);

const ConsoleTab = () => (
    <div className="h-full font-code text-sm p-4 text-foreground">
        <p><span className="text-blue-400">[INFO]</span> Application initialized.</p>
        <p><span className="text-yellow-400">[WARN]</span> Using mock data for file system.</p>
        <p><span className="text-green-400">[SUCCESS]</span> Component 'Button.tsx' loaded.</p>
        <p><span className="text-red-400">[ERROR]</span> Failed to fetch resource: net::ERR_CONNECTION_REFUSED at api/users.</p>
    </div>
);


export default function StatusPanel() {
  return (
    <div className="h-64 border-t bg-secondary/20">
      <Tabs defaultValue="terminal" className="h-full flex flex-col">
        <TabsList className="rounded-none justify-start border-b bg-transparent p-0">
          <TabsTrigger value="terminal" className="gap-2 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-background data-[state=active]:shadow-none">
            <Terminal className="h-4 w-4" />
            Terminal
          </TabsTrigger>
          <TabsTrigger value="console" className="gap-2 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-background data-[state=active]:shadow-none">
            <Bug className="h-4 w-4" />
            Console
          </TabsTrigger>
          <TabsTrigger value="ai-debugger" className="gap-2 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-background data-[state=active]:shadow-none">
            <Bot className="h-4 w-4" />
            AI Debugger
          </TabsTrigger>
          <TabsTrigger value="ai-creator" className="gap-2 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-background data-[state=active]:shadow-none">
            <Wand2 className="h-4 w-4" />
            AI Creator
          </TabsTrigger>
        </TabsList>
        <TabsContent value="terminal" className="flex-1 mt-0 overflow-y-auto">
            <TerminalTab />
        </TabsContent>
        <TabsContent value="console" className="flex-1 mt-0 overflow-y-auto">
            <ConsoleTab />
        </TabsContent>
        <TabsContent value="ai-debugger" className="flex-1 mt-0 overflow-y-auto">
            <AiDebugger />
        </TabsContent>
        <TabsContent value="ai-creator" className="flex-1 mt-0 overflow-y-auto">
            <AiAppCreator />
        </TabsContent>
      </Tabs>
    </div>
  );
}
