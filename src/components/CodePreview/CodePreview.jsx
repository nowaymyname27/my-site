// src/components/CodePreview/CodePreview.jsx
"use client";
import { useMemo, useState } from "react";
import hljs from "highlight.js";
import "highlight.js/styles/github-dark.css";
import "./hljs-overrides.css";

export default function CodePreview({
  code = "",
  label = "",
  className = "",
  onRefresh,
  lang,
}) {
  const formatted = useMemo(() => code.replace(/\\n/g, "\n"), [code]);

  const highlighted = useMemo(() => {
    try {
      if (lang) {
        return hljs.highlight(formatted, { language: lang }).value;
      }
      const res = hljs.highlightAuto(formatted);
      return (
        res?.value ?? hljs.highlight(formatted, { language: "plaintext" }).value
      );
    } catch {
      return formatted
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    }
  }, [formatted, lang]);

  const [copied, setCopied] = useState(false);
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  }

  return (
    <div className={`relative overflow-hidden rounded-2xl ${className}`}>
      {/* Subtle themed glow */}
      <div
        className="pointer-events-none absolute -inset-2 -z-10 rounded-2xl"
        style={{
          background:
            "linear-gradient(135deg, rgba(160,1,1,0.35), rgba(160,1,1,0.0))",
        }}
        aria-hidden
      />

      {/* Outer card */}
      <div
        className="w-full rounded-2xl p-4 shadow-xl md:p-5"
        style={{
          backgroundColor: "var(--site-bg)",
          border: "1px solid var(--site-red)",
        }}
      >
        <div className="flex items-center justify-between gap-3 px-1 pb-2">
          <div
            className="truncate text-sm font-medium"
            style={{ color: "var(--site-red-text)" }}
          >
            {label || "Snippet"}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="rounded-lg px-2 py-1 text-xs font-semibold transition-colors"
              style={{
                border: "1px solid var(--site-red)",
                color: "var(--site-red-text)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "rgba(160,1,1,0.15)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "transparent")
              }
            >
              {copied ? "Copied!" : "Copy"}
            </button>

            {onRefresh && (
              <button
                onClick={onRefresh}
                className="rounded-lg px-2 py-1 text-xs font-semibold transition-colors"
                style={{
                  border: "1px solid var(--site-red)",
                  color: "var(--site-red-text)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "rgba(160,1,1,0.15)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "transparent")
                }
              >
                Refresh
              </button>
            )}
          </div>
        </div>

        {/* Inner code box */}
        <div
          className="rounded-xl p-4 md:p-5"
          style={{
            backgroundColor: "#0e0d0dff",
            border: "1px solid var(--site-red)",
          }}
        >
          <pre
            className="overflow-x-auto rounded-lg p-6 font-mono text-sm leading-relaxed md:text-base"
            style={{
              backgroundColor: "#0e0d0dff",
              color: "var(--site-soft-white)",
            }}
          >
            <code
              className="hljs"
              dangerouslySetInnerHTML={{ __html: highlighted }}
            />
          </pre>
        </div>
      </div>
    </div>
  );
}
