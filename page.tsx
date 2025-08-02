'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/header';
import { CodeEditor } from '@/components/code-editor';
import { LivePreview } from '@/components/live-preview';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";

// Local storage keys
const LOCAL_STORAGE_KEYS = {
  html: 'coderunner-html',
  css: 'coderunner-css',
  js: 'coderunner-js',
};

// Default values
const DEFAULTS = {
  html: '<h1>Hello, World!</h1>\n<p>Start coding to see your changes live.</p>',
  css: 'body {\n  font-family: sans-serif;\n  color: #333;\n}',
  js: 'console.log("Welcome to CodeRunner!");',
};

export default function Home() {
  const [html, setHtml] = useState('');
  const [css, setCss] = useState('');
  const [js, setJs] = useState('');
  const [srcDoc, setSrcDoc] = useState('');
  const [showPreview, setShowPreview] = useState(true);

  // Load code from local storage on initial render
  useEffect(() => {
    try {
      const storedHtml = localStorage.getItem(LOCAL_STORAGE_KEYS.html) ?? DEFAULTS.html;
      const storedCss = localStorage.getItem(LOCAL_STORAGE_KEYS.css) ?? DEFAULTS.css;
      const storedJs = localStorage.getItem(LOCAL_STORAGE_KEYS.js) ?? DEFAULTS.js;
      setHtml(storedHtml);
      setCss(storedCss);
      setJs(storedJs);
    } catch (error) {
        setHtml(DEFAULTS.html);
        setCss(DEFAULTS.css);
        setJs(DEFAULTS.js);
    }
  }, []);

  // Save code to local storage on change
  useEffect(() => {
    try {
        if(html) localStorage.setItem(LOCAL_STORAGE_KEYS.html, html);
        if(css) localStorage.setItem(LOCAL_STORAGE_KEYS.css, css);
        if(js) localStorage.setItem(LOCAL_STORAGE_KEYS.js, js);
    } catch (error) {
        console.error("Failed to save to local storage", error);
    }
  }, [html, css, js]);


  useEffect(() => {
    const timeout = setTimeout(() => {
      setSrcDoc(`
        <html>
          <head>
            <style>${css}</style>
          </head>
          <body>
            ${html}
            <script>${js}</script>
          </body>
        </html>
      `);
    }, 250);

    return () => clearTimeout(timeout);
  }, [html, css, js]);

  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      <Header 
        html={html} 
        css={css} 
        js={js} 
        showPreview={showPreview}
        setShowPreview={setShowPreview}
      />
      <main className="flex-grow overflow-hidden">
        <ResizablePanelGroup direction="vertical" className="h-full w-full">
          {showPreview && (
            <ResizablePanel defaultSize={40} minSize={30}>
                <div className="h-full w-full overflow-auto">
                    <LivePreview srcDoc={srcDoc} />
                </div>
            </ResizablePanel>
          )}
          {showPreview && <ResizableHandle withHandle />}
          <ResizablePanel defaultSize={showPreview ? 60 : 100} minSize={30}>
              <div className="h-full w-full overflow-auto">
                <CodeEditor
                    html={html}
                    setHtml={setHtml}
                    css={css}
                    setCss={setCss}
                    js={js}
                    setJs={setJs}
                />
              </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </main>
    </div>
  );
}