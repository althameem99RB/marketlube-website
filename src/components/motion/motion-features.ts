/**
 * Motion feature bundle, loaded async by <MotionProvider> so it stays out of
 * every route's first-load JS. domMax (animations + gestures + layout) —
 * layout projection is needed site-wide: the header's nav lozenge
 * (layoutId) and mobile menu (layout), plus /work filters, the case-study
 * local nav and the blog TOC marker.
 */
import { domMax } from "motion/react";

export default domMax;
