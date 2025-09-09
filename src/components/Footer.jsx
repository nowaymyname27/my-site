"use client";

export default function Footer() {
  return (
    <footer
      className="border-t backdrop-blur"
      style={{ backgroundColor: "var(--site-red)" }}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row">
        <div className="flex items-center gap-4 text-sm text-white">
          <span
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-white"
            style={{ backgroundColor: "var(--site-red)" }}
          >
            <img
              src="/icons/fox.svg"
              alt="Starter logo"
              className="h-7 w-15 rounded-full"
            />
          </span>
          <span>Jose Ramirez</span>
          <span>© {new Date().getFullYear()}</span>
          <span>V 1.2.0</span>
        </div>
      </div>
    </footer>
  );
}
