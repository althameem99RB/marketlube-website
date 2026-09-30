# finish:intro-brands — progress

## State found (predecessor cut off)
- Built + committed: home/marquee/{engine.ts,VelocityMarquee.tsx,marquee.module.css}; ClientMarquee.tsx, HomeIntro.tsx, Manifesto.tsx, extra/clients.ts edited; MarqueeLights.tsx + extra/marquee.module.css already deleted.
- Left over: DEBUG `__mq` hook in engine.ts; hover opacity 0.3s (rule 7 wants 150–250 ms); hover stop tau 0.24 s (~0.7 s to settle).

## Next
- snappy hover/stop timings, remove debug hook, verify 1440/390 + hover/scroll probe, idle cost, tsc.

## Done (this session)
- engine.ts: hover/focus/pause stop tau 0.24→0.07 s (measured: −88→−24 px/s at 80 ms, 0 at ~250 ms); resume-after-hold tau 0.08 s with no lean (`resuming` flag); scroll push unchanged (attack 0.1 s, momentum release 0.45 s).
- marquee.module.css: mark opacity transitions 0.3 s→0.15 s (rule 7).
- HomeIntro.tsx: arrow nudge 300→200 ms; manifesto apostrophe → ’.
- ClientMarquee.tsx: INSET map — Big Deals PNG has ~50% transparent padding, so it rendered tiny; sized by its ink box now, negative margins remove the padding.
- Screens: scratchpad/r1/finish-intro-brands/{sec-1440,sec-390}.png viewed — OK.

- Probe (1440): hover opacity 1 / others 0.22; leave → −63/−79/−85 px/s at 80/160/250 ms, back on compositor anim; wheel down −331 px/s skew +1.07°, up +151 px/s skew −1.26°, springs back; pause holds still, play resumes in 0.4 s; Tab reaches the 14 real links only (dup links 0 tabbable), focus holds row; offscreen → anim paused. 390: no overflow, scroll push −239 px/s skew 0.87°, tap doesn't hold, pause target 44 px; reduced motion: 0 animations, static wrapped rows, control hidden.
- `__mq` debug hook removed. tsc: clean for owned files. Idle cost A−B (steady windows): 0 layouts, paints ≈ equal.
- Screens viewed: sec-1440, sec-390, hover-1440, reduced-390 (scratchpad/r1/finish-intro-brands/).

## Status: DONE
