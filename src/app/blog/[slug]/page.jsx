import { notFound } from "next/navigation";
import { getAllSlugs, getPostBySlug } from "@/lib/blog";
import ReaderTuner from "@/components/ReaderTuner";

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata(props) {
  const { slug } = await props.params;
  try {
    const { meta } = await getPostBySlug(slug);
    return { title: meta.title, description: meta.summary };
  } catch {
    return { title: "Post" };
  }
}

export default async function BlogPostPage(props) {
  const { slug } = await props.params;
  try {
    const { meta, html } = await getPostBySlug(slug);
    return (
      <ReaderTuner>
        <article
          className="mx-auto max-w-5xl px-6 py-16 text-white"
          /* background now correctly picks up ReaderTuner’s CSS var */
          style={{ backgroundColor: "var(--reader-bg, var(--site-bg))" }}
        >
          <header>
            <h1 className="text-4xl font-bold">{meta.title}</h1>
            <p
              className="mt-2 text-sm"
              style={{ color: "var(--site-soft-white)" }}
            >
              {new Date(meta.date).toLocaleDateString()}
            </p>
            {meta.tags?.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-3">
                {meta.tags.map((t) => (
                  <span
                    key={t}
                    className="mb-5 rounded-full px-2 py-0.5 text-[11px]"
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
          </header>

          <div
            className="
              mt-8 leading-7

              /* paragraphs */
              [&>p]:mt-5 [&>p:first-child]:mt-0

              /* headings */
              [&>h1]:mt-10 [&>h1]:text-3xl [&>h1]:font-bold
              [&>h2]:mt-8  [&>h2]:text-2xl [&>h2]:font-semibold
              [&>h3]:mt-6  [&>h3]:text-xl  [&>h3]:font-semibold

              /* lists */
              [&>ul]:mt-5 [&>ol]:mt-5
              [&>ul]:list-disc [&>ol]:list-decimal
              [&>ul]:pl-6 [&>ol]:pl-6
              [&>li]:mt-2

              /* blockquote */
              [&>blockquote]:mt-6 [&>blockquote]:border-l
              [&>blockquote]:pl-4 [&>blockquote]:italic

              /* code blocks */
              [&>pre]:mt-6 [&>pre]:rounded-lg [&>pre]:p-4
              [&>pre>code]:block

              /* inline code */
              [&_code:not(pre_*)]:rounded
              [&_code:not(pre_*)]:px-1.5
              [&_code:not(pre_*)]:py-0.5
            "
            /* Text sizing/contrast, and slight clarity at higher contrast */
            style={{
              color: "var(--reader-text, var(--site-soft-white))",
              fontSize: "calc(1rem * var(--reader-scale, 1))",
              lineHeight: "calc(1.75 * var(--reader-scale, 1))",
              textShadow: "var(--reader-shadow, none)",
              maxWidth: "78ch",
              marginLeft: "auto",
              marginRight: "auto",
            }}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </article>
      </ReaderTuner>
    );
  } catch {
    notFound();
  }
}
