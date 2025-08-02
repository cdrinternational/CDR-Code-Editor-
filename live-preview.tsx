'use client';

type LivePreviewProps = {
  srcDoc: string;
};

export function LivePreview({ srcDoc }: LivePreviewProps) {
  return (
    <div className="h-full w-full bg-white overflow-auto">
      <iframe
        srcDoc={srcDoc}
        title="Live Preview"
        sandbox="allow-scripts"
        frameBorder="0"
        width="100%"
        height="100%"
      />
    </div>
  );
}