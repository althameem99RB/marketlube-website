/**
 * Quiet breadcrumb trail for the blog (plain type, slashes, no pills) +
 * the matching BreadcrumbList JSON-LD. "Home" is prepended automatically;
 * the last item is the current page (not a link).
 */
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/cn";

export function Crumbs({
  items,
  className,
  schema = true,
}: {
  items: { name: string; path: string }[];
  className?: string;
  /** false when the page already emits its own BreadcrumbList */
  schema?: boolean;
}) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      {schema && <JsonLd data={breadcrumbJsonLd(all)} />}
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
                    <Link href={item.path} className="-mx-2 -my-3 inline-flex min-h-11 items-center px-2 transition-colors duration-200 hover:text-fg">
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
