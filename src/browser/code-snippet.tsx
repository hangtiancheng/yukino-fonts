import type { CodeSnippet } from "./snippet.js";

export function Highlight({ snippet }: { snippet: CodeSnippet }) {
  return (
    <pre className="shiki" style={snippet.rootStyle}>
      <code>
        {snippet.lines.flatMap((line, index) => {
          const row = (
            <span className="line">
              {line.map(([text, style]) => (
                <span style={snippet.styles[style]}>{text}</span>
              ))}
            </span>
          );
          return index === 0 ? [row] : ["\n", row];
        })}
      </code>
    </pre>
  );
}
