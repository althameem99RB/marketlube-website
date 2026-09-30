/**
 * Visible crumbs + matching BreadcrumbList JSON-LD (server-rendered).
 * Quiet on purpose: small grey links split by slashes, the current page a
 * shade brighter. Tall hit areas without visual bulk — no pills, no dots.
 */
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/cn";

export function Breadcrumbs({
  items,
  className,
}: {
  items: { name: string; path: string }[];
  className?: string;
}) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(all)} />
      <nav aria-label="Breadcrumb" className={cn("text-[0.8125rem] text-fg-3", className)}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {all.map((item, i) => {
            const last = i === all.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="text-fg-2">
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link
                      href={item.path}
                      className="-mx-2 -my-2 inline-flex min-h-11 items-center px-2 py-2 decoration-fg-4 underline-offset-4 transition-colors duration-200 hover:text-fg hover:underline"
                    >
                      {item.name}
                    </Link>
                    <span aria-hidden className="text-fg-4">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
