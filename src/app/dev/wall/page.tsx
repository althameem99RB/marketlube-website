/**
 * Dev-only preview of the home hero work wall (noindex). The home-page
 * agent mounts <WorkWall /> at the top of "/"; this route lets the wall be
 * reviewed in isolation.
 */
import type { Metadata } from "next";
import { WorkWall } from "@/components/home/WorkWall";

export const metadata: Metadata = {
  title: "Work wall preview",
  robots: { index: false, follow: false },
};

export default function WallPreviewPage() {
  return (
    <>
      <WorkWall />
      <section className="container-x section-y">
        <p className="eyebrow mb-4">Preview</p>
        <p className="max-w-[48ch] text-lead text-fg-2">
          Spacer below the hero, to check the scroll exit and the seam into the next section.
        </p>
      </section>
      <div className="h-[60vh]" />
    </>
  );
}
