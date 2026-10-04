/**
 * GSAP core + ScrollTrigger, registered once. Never import this file
 * statically: it is the chunk that loadGsap() in ./gsap.ts fetches after
 * first paint (B6: scroll-animation libraries stay out of every route's
 * first-load JS). Import from "@/lib/gsap" instead.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: "expo.out", duration: 0.9 });

// Don't recalc every trigger when the mobile URL bar shows/hides
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };
