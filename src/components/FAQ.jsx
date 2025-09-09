"use client";

export default function FAQ() {
  const faqs = [
    {
      q: "What’s your core skill set?",
      a: "I build things with React, Next.js, and Tailwind CSS, and I’m comfortable on the backend with Node.js. I’ve also worked with SQL, Docker, and a bit of AWS. In short: I know enough to ship full-stack projects without getting lost.",
    },
    {
      q: "Why should I hire you?",
      a: "I like figuring things out the hard way. I’d rather read the docs, experiment, and really understand what’s going on. The result: I write code that’s clean, easy to follow, and doesn’t feel like a black box.",
    },
    {
      q: "How do you work with others?",
      a: "I try to keep things simple: communicate clearly, set realistic expectations, and follow through. I just like solving problems with people who care about what they’re building.",
    },
    {
      q: "What value do you add beyond coding?",
      a: "I’m good at stepping back and asking: ‘what’s the actual problem we’re solving?’ Sometimes the answer isn’t more code, it’s a simpler approach, a clearer process, or just not overcomplicating things in the first place.",
    },
  ];

  return (
    <section
      id="faq"
      className="w-full relative py-16 md:py-24 text-white"
      style={{ backgroundColor: "var(--site-bg)" }}
    >
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          Frequently Asked Questions
        </h2>

        <div className="mx-auto mt-8 grid max-w-3xl gap-6">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-xl border p-4 transition-all duration-300 glow-red-both-open"
              style={{ borderColor: "var(--site-red)" }}
            >
              <summary
                className="flex cursor-pointer list-none items-center justify-between font-medium rounded-lg px-1 transition-colors duration-300 group-hover:[&>span]:text-[var(--site-red-text)] group-open:[&>span]:text-[var(--site-red-text)] group-hover:[&>svg]:text-[var(--site-red-text)] group-open:[&>svg]:text-[var(--site-red-text)]"
                style={{ color: "var(--site-soft-white)" }}
              >
                <span>{item.q}</span>
                <svg
                  className="h-5 w-5 transition-all duration-300 group-open:rotate-180"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  style={{ color: "var(--site-soft-white)" }}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>

              <p
                className="mt-2 text-sm transition-colors duration-300"
                style={{ color: "var(--site-soft-white)" }}
              >
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
