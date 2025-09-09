"use client";

export default function ProjectCard({
  project,
  renderActions,
  className = "",
}) {
  const { title, blurb, image, tech = [] } = project;

  return (
    <article
      className={`group rounded-2xl p-5 transition-all duration-300 glow-red-both-hover float-scale-102 ${className}`}
      style={{
        backgroundColor: "var(--site-bg)",
        border: "1px solid var(--site-red)",
      }}
    >
      {/* Thumb */}
      <div
        className="flex h-50 items-center justify-center rounded-xl"
        style={{
          border: "1px solid var(--site-red)",
          backgroundColor: "var(--site-bg)",
        }}
      >
        <img
          src={image}
          alt={`${title} logo`}
          className="min-h-30 max-h-30 w-auto opacity-90 transition group-hover:opacity-100"
        />
      </div>

      {/* Content */}
      <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
      {blurb && (
        <p className="mt-2 text-sm" style={{ color: "var(--site-soft-white)" }}>
          {blurb}
        </p>
      )}

      {/* Tags */}
      {tech.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {tech.map((t) => (
            <span
              key={t}
              className="rounded-full px-2 py-0.5 text-[11px]"
              style={{
                border: "1px solid var(--site-red)",
                color: "var(--site-red-text)",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      )}

      {/* Actions (slot) */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {typeof renderActions === "function" ? renderActions(project) : null}
      </div>
    </article>
  );
}
