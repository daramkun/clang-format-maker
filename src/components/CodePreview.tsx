interface CodePreviewProps {
  title: string;
  code: string;
  meta?: string;
}

export const CodePreview = ({ title, code, meta }: CodePreviewProps) => (
  <section className="preview-pane">
    <div className="preview-header">
      <h2>{title}</h2>
      {meta && <span className="preview-meta">{meta}</span>}
    </div>
    <pre>
      <code>{code}</code>
    </pre>
  </section>
);
