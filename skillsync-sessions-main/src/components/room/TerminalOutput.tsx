import { Terminal, X } from "lucide-react";

interface Props {
  output: string;
  visible: boolean;
  onClose: () => void;
}

export default function TerminalOutput({ output, visible, onClose }: Props) {
  if (!visible) return null;

  return (
    <div className="flex flex-col border-t border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-3 py-1">
        <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <Terminal className="h-3.5 w-3.5" /> Terminal Output
        </span>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <pre className="max-h-40 overflow-auto p-3 font-mono text-xs leading-relaxed text-accent whitespace-pre-wrap">
        {output || "No output yet."}
      </pre>
    </div>
  );
}
