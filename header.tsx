'use client';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
    DropdownMenuContent,
      DropdownMenuItem,
        DropdownMenuTrigger,
        } from '@/components/ui/dropdown-menu';
        import { Download, CodeXml, Eye, EyeOff } from 'lucide-react';
        import type { Dispatch, SetStateAction } from 'react';


        type HeaderProps = {
          html: string;
            css: string;
              js: string;
                showPreview: boolean;
                  setShowPreview: Dispatch<SetStateAction<boolean>>;
                  };

                  export function Header({ html, css, js, showPreview, setShowPreview }: HeaderProps) {
                    const downloadFile = (filename: string, content: string, type: string) => {
                        const blob = new Blob([content], { type });
                            const url = URL.createObjectURL(blob);
                                const a = document.createElement('a');
                                    a.href = url;
                                        a.download = filename;
                                            document.body.appendChild(a);
                                                a.click();
                                                    document.body.removeChild(a);
                                                        URL.revokeObjectURL(url);
                                                          };

                                                            const handleDownloadSingleFile = () => {
                                                                const content = `
                                                                <!DOCTYPE html>
                                                                <html lang="en">
                                                                <head>
                                                                  <meta charset="UTF-8">
                                                                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                                                                      <title>CodeRunner Export</title>
                                                                        <style>
                                                                        ${css}
                                                                          </style>
                                                                          </head>
                                                                          <body>
                                                                          ${html}
                                                                            <script>
                                                                            ${js}
                                                                              </script>
                                                                              </body>
                                                                              </html>`;
                                                                                  downloadFile('index.html', content, 'text/html');
                                                                                    };

                                                                                      const handleDownloadSeparateFiles = () => {
                                                                                          const htmlContent = `
                                                                                          <!DOCTYPE html>
                                                                                          <html lang="en">
                                                                                          <head>
                                                                                            <meta charset="UTF-8">
                                                                                              <meta name="viewport" content="width=device-width, initial-scale=1.0">
                                                                                                <title>CodeRunner Export</title>
                                                                                                  <link rel="stylesheet" href="style.css">
                                                                                                  </head>
                                                                                                  <body>
                                                                                                  ${html}
                                                                                                    <script src="script.js"></script>
                                                                                                    </body>
                                                                                                    </html>`;
                                                                                                        downloadFile('index.html', htmlContent, 'text/html');
                                                                                                            downloadFile('style.css', css, 'text/css');
                                                                                                                downloadFile('script.js', js, 'text/javascript');
                                                                                                                  };

                                                                                                                    return (
                                                                                                                        <header className="flex items-center justify-between p-2 px-4 border-b bg-background shadow-sm">
                                                                                                                              <div className="flex items-center gap-2">
                                                                                                                                      <CodeXml className="h-6 w-6 text-primary" />
                                                                                                                                              <h1 className="text-xl font-bold text-foreground">CodeRunner</h1>
                                                                                                                                                    </div>
                                                                                                                                                          <div className="flex items-center gap-2">
                                                                                                                                                                  <Button variant="outline" onClick={() => setShowPreview(!showPreview)}>
                                                                                                                                                                              {showPreview ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
                                                                                                                                                                                          Toggle Preview
                                                                                                                                                                                                  </Button>
                                                                                                                                                                                                          <DropdownMenu>
                                                                                                                                                                                                                      <DropdownMenuTrigger asChild>
                                                                                                                                                                                                                                  <Button>
                                                                                                                                                                                                                                                  <Download className="mr-2 h-4 w-4" />
                                                                                                                                                                                                                                                                  Download
                                                                                                                                                                                                                                                                              </Button>
                                                                                                                                                                                                                                                                                          </DropdownMenuTrigger>
                                                                                                                                                                                                                                                                                                      <DropdownMenuContent>
                                                                                                                                                                                                                                                                                                                  <DropdownMenuItem onClick={handleDownloadSingleFile}>
                                                                                                                                                                                                                                                                                                                                  Download as single file
                                                                                                                                                                                                                                                                                                                                              </DropdownMenuItem>
                                                                                                                                                                                                                                                                                                                                                          <DropdownMenuItem onClick={handleDownloadSeparateFiles}>
                                                                                                                                                                                                                                                                                                                                                                          Download as separate files
                                                                                                                                                                                                                                                                                                                                                                                      </DropdownMenuItem>
                                                                                                                                                                                                                                                                                                                                                                                                  </DropdownMenuContent>
                                                                                                                                                                                                                                                                                                                                                                                                          </DropdownMenu>
                                                                                                                                                                                                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                                                                                                                                                                                                                    </header>
                                                                                                                                                                                                                                                                                                                                                                                                                      );
                                                                                                                                                                                                                                                                                                                                                                                                                      }