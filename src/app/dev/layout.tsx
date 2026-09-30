/**
 * /dev/* — review-only previews (work wall, mock art). Never part of the
 * live site: every production build (next build → NODE_ENV=production)
 * renders these routes as a 404, on Vercel and anywhere else. The dev
 * server (next dev) keeps them for side-by-side checks.
 */
import { notFound } from "next/navigation";

export default function DevLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") notFound();
  return children;
}
