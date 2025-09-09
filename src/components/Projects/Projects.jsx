"use client";

import Link from "next/link";
import projectsData from "@/data/projects.json";
import ProjectCard from "@/components/Projects/ProjectCard";

function isExternal(url = "") {
  return /^https?:\/\//i.test(url);
}

export default function Projects({
  projects = projectsData,
  title = "Projects",
}) {
  // Decide buttons per project here (totally flexible)
  const renderActions = (p) => {
    const links = p.links || {};
    const buttons = [];

    // Live Demo (internal or external)
    if (links.demo) {
      const DemoEl = isExternal(links.demo) ? "a" : Link;
      buttons.push(
        <DemoEl
          key="demo"
          href={links.demo}
          {...(isExternal(links.demo)
            ? { target: "_blank", rel: "noreferrer" }
            : {})}
          className="rounded-lg px-3 py-1.5 text-sm font-semibold text-white transition-colors"
          style={{ backgroundColor: "var(--site-red)" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.filter = "brightness(0.95)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.filter = "none")}
        >
          Live Demo
        </DemoEl>
      );
    }

    // Source
    if (links.code) {
      buttons.push(
        <a
          key="code"
          href={links.code}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors"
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
          Source
        </a>
      );
    }

    // Optional extras
    if (links.writeup) {
      const WriteEl = isExternal(links.writeup) ? "a" : Link;
      buttons.push(
        <WriteEl
          key="writeup"
          href={links.writeup}
          {...(isExternal(links.writeup)
            ? { target: "_blank", rel: "noreferrer" }
            : {})}
          className="rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors"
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
          Write-up
        </WriteEl>
      );
    }

    if (links.caseStudy) {
      const CaseEl = isExternal(links.caseStudy) ? "a" : Link;
      buttons.push(
        <CaseEl
          key="case"
          href={links.caseStudy}
          {...(isExternal(links.caseStudy)
            ? { target: "_blank", rel: "noreferrer" }
            : {})}
          className="rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors"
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
          Case Study
        </CaseEl>
      );
    }

    if (buttons.length === 0) {
      return (
        <span className="text-xs" style={{ color: "var(--site-soft-white)" }}>
          No public links yet
        </span>
      );
    }

    return buttons;
  };

  return (
    <section
      className="w-full text-white"
      style={{ backgroundColor: "var(--site-bg)" }}
    >
      <div className="mx-auto max-w-7xl px-6 py-16">
        <header className="flex items-end justify-between">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            {title}
          </h1>
          {/* Filters removed */}
        </header>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(projects || []).map((p) => (
            <ProjectCard
              key={p.slug}
              project={p}
              renderActions={renderActions}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
