export type File = {
  id: string;
  name: string;
  type: 'file';
  content: string;
};

export type Folder = {
  id:string;
  name: string;
  type: 'folder';
  children: FileSystemNode[];
};

export type FileSystemNode = File | Folder;

export const fileSystemData: Folder = {
  id: 'root',
  name: 'u-coder-app',
  type: 'folder',
  children: [
    {
      id: 'public',
      name: 'public',
      type: 'folder',
      children: [
        { id: 'index.html', name: 'index.html', type: 'file', content: '<html>\n  <head>\n    <title>U Coder App</title>\n  </head>\n  <body>\n    <div id="root"></div>\n  </body>\n</html>' },
        { id: 'favicon.ico', name: 'favicon.ico', type: 'file', content: '' },
      ],
    },
    {
      id: 'src',
      name: 'src',
      type: 'folder',
      children: [
        {
          id: 'components',
          name: 'components',
          type: 'folder',
          children: [
            { id: 'Button.tsx', name: 'Button.tsx', type: 'file', content: 'export default function Button() {\n  return <button>Click me</button>;\n}' },
          ],
        },
        { id: 'App.tsx', name: 'App.tsx', type: 'file', content: `import Button from './components/Button';\n\nexport default function App() {\n  return (\n    <div>\n      <h1>Welcome to U Coder</h1>\n      <p>This is a real-time preview of your application.</p>\n      <Button />\n    </div>\n  );\n}` },
        { id: 'index.css', name: 'index.css', type: 'file', content: 'body {\n  font-family: sans-serif;\n  margin: 0;\n  padding: 20px;\n  background-color: #f0f0f0;\n}' },
      ],
    },
    { id: 'package.json', name: 'package.json', type: 'file', content: '{ "name": "u-coder-app", "version": "1.0.0" }' },
    { id: 'google-service.json', name: 'google-service.json', type: 'file', content: '// This file is a placeholder.\n// In a real scenario, this would be populated with your Firebase project configuration.' },
  ],
};
