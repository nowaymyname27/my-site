"use client";

import { useState, useEffect, useCallback } from "react";
import CodePreview from "@/components/CodePreview/CodePreview";
import AutoHeight from "@/components/AutoHeight";
import snippets from "@/data/snippets.json";

function getRandomIndex(except = -1) {
  if (!Array.isArray(snippets) || snippets.length <= 1) return 0;
  let i = Math.floor(Math.random() * snippets.length);
  if (i === except) i = (i + 1) % snippets.length;
  return i;
}

export default function Improved() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    setIdx(getRandomIndex());
  }, []);

  const refreshSnippet = useCallback(() => {
    setIdx((prev) => getRandomIndex(prev));
  }, []);

  const snippet = snippets[idx] ?? { id: "init", code: "", label: "" };

  return (
    <section className="relative min-h-[75vh] flex items-center">
      <div className="mx-auto max-w-7xl px-6 py-16 w-full">
        {/* 1:2 layout so code takes ~66% */}
        <div className="grid gap-12 md:grid-cols-[1fr_2fr] items-start">
          {/* Left column (about/me copy) */}
          <div className="max-w-xl">
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium"
              style={{
                border: `1px solid var(--site-red)`,
                color: `var(--site-red-text)`,
              }}
            >
              <span
                className="inline-block h-2 w-2 rounded-full animate-pulse"
                style={{ backgroundColor: "var(--site-red)" }}
              />
              Built with: React, Next.js and Tailwind
            </span>

            <h1 className="mt-6 text-6xl font-bold leading-tight tracking-tight text-white md:text-7xl">
              Developer & Designer
            </h1>

            <p
              className="mt-6 text-lg md:text-xl"
              style={{ color: "var(--site-soft-white)" }}
            >
              You can have all this talent at your company!
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <a
                href="/projects"
                className="rounded-2xl px-6 py-4 text-center text-base font-semibold text-white shadow-sm hover:opacity-90"
                style={{ backgroundColor: "var(--site-red)" }}
              >
                See Projects
              </a>
              <a
                href="/files/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl px-6 py-4 text-center text-base font-semibold transition-colors"
                style={{
                  border: `1px solid var(--site-red)`,
                  color: `var(--site-red-text)`,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    "rgba(160, 1, 1, 0.15)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "transparent")
                }
              >
                Resume
              </a>
            </div>
          </div>

          {/* Right column (code preview ~2/3, taller) */}
          <div className="min-w-0 md:min-h-[500px] flex">
            <AutoHeight className="flex-1">
              <CodePreview
                key={snippet.id ?? idx}
                code={snippet.code}
                label={snippet.label}
                onRefresh={refreshSnippet}
                className="w-full h-full"
              />
            </AutoHeight>
          </div>
        </div>
      </div>
    </section>
  );
}
