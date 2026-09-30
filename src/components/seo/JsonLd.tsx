/**
 * Server-rendered JSON-LD — inline in the HTML, never lazy client scripts.
 * Accepts one block, a list, or null/undefined entries (builders such as
 * faqJsonLd return null when there is nothing to mark up); empty blocks
 * render nothing. "<" is escaped so a string in the data can never close
 * the script element.
 */
type Block = object | null | undefined | false;

export function JsonLd({ data }: { data: Block | Block[] }) {
  const blocks = (Array.isArray(data) ? data : [data]).filter((b): b is object => Boolean(b));
  if (!blocks.length) return null;
  return (
    <>
      {blocks.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}
