import Editor from "@monaco-editor/react";
import { Play, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const LANG_MAP: Record<string, string> = {
  javascript: "javascript",
  typescript: "typescript",
  python: "python",
  "c++": "cpp",
  java: "java",
  go: "go",
  rust: "rust",
};

const DEFAULT_CODE: Record<string, string> = {
  javascript: `// Welcome to CodeSwap Live Editor\n\nfunction fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}\n\nfor (let i = 0; i < 10; i++) {\n  console.log(\`fib(\${i}) = \${fibonacci(i)}\`);\n}\n`,
  typescript: `// TypeScript Mode\n\nfunction greet(name: string): string {\n  return \`Hello, \${name}!\`;\n}\n\nconsole.log(greet("CodeSwap"));\n`,
  python: `# Python Mode\n\ndef fibonacci(n: int) -> int:\n    if n <= 1:\n        return n\n    return fibonacci(n - 1) + fibonacci(n - 2)\n\nfor i in range(10):\n    print(f"fib({i}) = {fibonacci(i)}")\n`,
  "c++": `// C++ Mode\n#include <iostream>\nusing namespace std;\n\nint fibonacci(int n) {\n    if (n <= 1) return n;\n    return fibonacci(n - 1) + fibonacci(n - 2);\n}\n\nint main() {\n    for (int i = 0; i < 10; i++)\n        cout << "fib(" << i << ") = " << fibonacci(i) << endl;\n    return 0;\n}\n`,
  java: `// Java Mode\npublic class Main {\n    static int fibonacci(int n) {\n        if (n <= 1) return n;\n        return fibonacci(n - 1) + fibonacci(n - 2);\n    }\n\n    public static void main(String[] args) {\n        for (int i = 0; i < 10; i++)\n            System.out.println("fib(" + i + ") = " + fibonacci(i));\n    }\n}\n`,
  go: `// Go Mode\npackage main\n\nimport "fmt"\n\nfunc fibonacci(n int) int {\n    if n <= 1 {\n        return n\n    }\n    return fibonacci(n-1) + fibonacci(n-2)\n}\n\nfunc main() {\n    for i := 0; i < 10; i++ {\n        fmt.Printf("fib(%d) = %d\\n", i, fibonacci(i))\n    }\n}\n`,
  rust: `// Rust Mode\nfn fibonacci(n: u32) -> u32 {\n    if n <= 1 { return n; }\n    fibonacci(n - 1) + fibonacci(n - 2)\n}\n\nfn main() {\n    for i in 0..10 {\n        println!("fib({}) = {}", i, fibonacci(i));\n    }\n}\n`,
};

const MOCK_OUTPUTS: Record<string, string> = {
  javascript: "fib(0) = 0\nfib(1) = 1\nfib(2) = 1\nfib(3) = 2\nfib(4) = 3\nfib(5) = 5\nfib(6) = 8\nfib(7) = 13\nfib(8) = 21\nfib(9) = 34",
  typescript: "Hello, CodeSwap!",
  python: "fib(0) = 0\nfib(1) = 1\nfib(2) = 1\nfib(3) = 2\nfib(4) = 3\nfib(5) = 5\nfib(6) = 8\nfib(7) = 13\nfib(8) = 21\nfib(9) = 34",
  "c++": "fib(0) = 0\nfib(1) = 1\nfib(2) = 1\nfib(3) = 2\nfib(4) = 3\nfib(5) = 5\nfib(6) = 8\nfib(7) = 13\nfib(8) = 21\nfib(9) = 34",
  java: "fib(0) = 0\nfib(1) = 1\nfib(2) = 1\nfib(3) = 2\nfib(4) = 3\nfib(5) = 5\nfib(6) = 8\nfib(7) = 13\nfib(8) = 21\nfib(9) = 34",
  go: "fib(0) = 0\nfib(1) = 1\nfib(2) = 1\nfib(3) = 2\nfib(4) = 3\nfib(5) = 5\nfib(6) = 8\nfib(7) = 13\nfib(8) = 21\nfib(9) = 34",
  rust: "fib(0) = 0\nfib(1) = 1\nfib(2) = 1\nfib(3) = 2\nfib(4) = 3\nfib(5) = 5\nfib(6) = 8\nfib(7) = 13\nfib(8) = 21\nfib(9) = 34",
};

interface Props {
  language: string;
  onLanguageChange: (lang: string) => void;
  roomId: string;
  onRun: (output: string) => void;
  isTyping: boolean;
  onTyping: (v: boolean) => void;
}

export default function CodeEditorPanel({
  language,
  onLanguageChange,
  roomId,
  onRun,
  isTyping,
  onTyping,
}: Props) {
  const [code, setCode] = useState(DEFAULT_CODE[language] || "");
  const [running, setRunning] = useState(false);
  const typingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync code to localStorage for cross-tab simulation
  useEffect(() => {
    localStorage.setItem(`codeswap-room-${roomId}`, code);
  }, [code, roomId]);

  // Listen for cross-tab updates
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === `codeswap-room-${roomId}` && e.newValue) {
        setCode(e.newValue);
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [roomId]);

  // Update default code when language changes
  useEffect(() => {
    setCode(DEFAULT_CODE[language] || "");
  }, [language]);

  const handleCodeChange = (value: string | undefined) => {
    setCode(value || "");
    onTyping(true);
    if (typingTimeout.current) clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => onTyping(false), 1500);
  };

  const handleRun = () => {
    setRunning(true);
    // Simulate execution delay
    setTimeout(() => {
      setRunning(false);
      onRun(`$ Running ${language}...\n\n${MOCK_OUTPUTS[language] || "Execution complete."}\n\n[Process exited with code 0]`);
    }, 800);
  };

  const languages = Object.keys(DEFAULT_CODE);

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-border bg-secondary/50 px-3 py-1.5">
        <div className="flex items-center gap-3">
          <div className="relative">
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value)}
              className="appearance-none rounded-md border border-border bg-card pl-3 pr-7 py-1 text-xs font-medium text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              {languages.map((l) => (
                <option key={l} value={l}>
                  {l.charAt(0).toUpperCase() + l.slice(1)}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3 w-3 -translate-y-1/2 text-muted-foreground" />
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            main.{language === "python" ? "py" : language === "c++" ? "cpp" : language === "typescript" ? "ts" : language === "java" ? "java" : language === "go" ? "go" : language === "rust" ? "rs" : "js"}
          </span>
          {isTyping && (
            <span className="text-[10px] text-primary animate-pulse">Bob is editing code…</span>
          )}
        </div>
        <button
          onClick={handleRun}
          disabled={running}
          className="flex items-center gap-1.5 rounded-md bg-accent/10 px-3 py-1 text-xs font-semibold text-accent transition-colors hover:bg-accent/20 disabled:opacity-50"
        >
          <Play className="h-3 w-3" />
          {running ? "Running…" : "Run"}
        </button>
      </div>

      {/* Monaco Editor */}
      <div className="flex-1">
        <Editor
          height="100%"
          language={LANG_MAP[language] || "javascript"}
          value={code}
          onChange={handleCodeChange}
          theme="vs-dark"
          options={{
            fontSize: 14,
            fontFamily: "'JetBrains Mono', monospace",
            minimap: { enabled: false },
            lineNumbers: "on",
            roundedSelection: true,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 12 },
            bracketPairColorization: { enabled: true },
            cursorBlinking: "smooth",
            smoothScrolling: true,
            wordWrap: "on",
          }}
        />
      </div>
    </div>
  );
}
