import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

type BlogPostContentProps = {
  content: string;
};

export function BlogPostContent({ content }: BlogPostContentProps) {
  return (
    <div className="space-y-6 text-lg leading-8 text-muted-foreground">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ ...props }) => (
            <h2
              className="mt-12 text-3xl font-semibold leading-tight text-foreground"
              {...props}
            />
          ),
          h3: ({ ...props }) => (
            <h3
              className="mt-10 text-2xl font-semibold leading-tight text-foreground"
              {...props}
            />
          ),
          p: ({ ...props }) => <p className="text-lg leading-8" {...props} />,
          ul: ({ ...props }) => (
            <ul className="list-disc space-y-3 pl-6 marker:text-primary" {...props} />
          ),
          ol: ({ ...props }) => (
            <ol className="list-decimal space-y-3 pl-6 marker:text-primary" {...props} />
          ),
          li: ({ ...props }) => <li className="pl-1" {...props} />,
          a: ({ ...props }) => (
            <a
              className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
              {...props}
            />
          ),
          blockquote: ({ ...props }) => (
            <blockquote
              className="border-l-4 border-primary/30 pl-6 italic text-foreground"
              {...props}
            />
          ),
          strong: ({ ...props }) => (
            <strong className="font-semibold text-foreground" {...props} />
          ),
          code: ({ className, children, ...props }) => {
            const isInline = !className;

            if (isInline) {
              return (
                <code
                  className="rounded bg-secondary px-1.5 py-0.5 font-mono text-base text-foreground"
                  {...props}
                >
                  {children}
                </code>
              );
            }

            return (
              <code
                className="block overflow-x-auto rounded-lg bg-secondary p-4 font-mono text-base text-foreground"
                {...props}
              >
                {children}
              </code>
            );
          },
          hr: ({ ...props }) => <hr className="border-border" {...props} />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
