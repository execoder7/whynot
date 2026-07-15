import { markdownToHtml } from "@/lib/markdown";

export function MarkdownContent({ source }: { source: string }) {
  return (
    <div
      className="markdown-body"
      dangerouslySetInnerHTML={{ __html: markdownToHtml(source) }}
    />
  );
}
