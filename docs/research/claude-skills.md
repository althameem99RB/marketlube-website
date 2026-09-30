# Claude Code skills for the marketlube.in redesign: research report (2026-09-28)

**Summary.** I found and checked 8 skill groups worth installing, 28 skills in all. I test-ran the install script below into a scratch folder and it produced 28 skills whose folder names match their `name:` fields. Nothing in the repo was changed. Every SKILL.md path listed returned HTTP 200 from raw.githubusercontent.com. I also cloned and read each repo at the commit shown in the install script.

The main risk is that several design skills contain "anti-AI-look" rules that clash with the founder's brief (Poppins, black-to-blue gradient, big headings). Tell Claude that the brief wins. Section 5 lists the specific rules.

Project facts that shaped the picks: the site runs `next@16.2.10` (the newest release is 16.3.6), `motion@^12.42.2`, `react@19.2.7` and Tailwind 4.3. Next's bundled docs are present at `node_modules/next/dist/docs`. There is no `AGENTS.md` and no `.claude/` folder in the project yet.

---

## 1. Ranked shortlist

| # | Skill(s) | Repo (stars, license) | Why it helps this project | Scripts? |
|---|---|---|---|---|
| 1 | **frontend-design** (Anthropic) | github.com/anthropics/skills (178.7k, Apache-2.0, official) | The official design-direction skill, and the most-installed design skill on skills.sh (about 930K installs). It plans colours, type and layout tokens first, then builds and critiques its own work. It says outright that the client's brief wins, so it won't fight Poppins or blue-black. | None. One Markdown file of 71 lines. |
| 2 | **apple-design, emil-design-eng, animate, review-animations, improve-animations, animation-vocabulary** (Emil Kowalski) | github.com/emilkowalski/skills (41.6k, MIT, active 2026-09-23) | `apple-design` turns Apple's WWDC talk "Designing Fluid Interfaces" into web practice: springs, momentum, interruptible motion, translucent layers, optical type tracking. That matches "Apple-like feel" directly. The other five cover motion craft: curves, durations, staggering, never animating from scale(0), and strict review. The examples use Motion (Framer Motion), which is already in the stack. | None. Markdown only. `review-animations` has `disable-model-invocation: true`, so it only runs when called as `/review-animations`. |
| 3 | **motion** (Motion AI Kit, official) | github.com/motiondivision/ai-kit (11★ because the repo is new, but it's the official Motion org; the npm package `motion-ai` is MIT; no LICENSE file in the repo) | Correct `motion/react` v12 API use, advice on when to use CSS versus Motion, CSS spring generation and upgrade guidance, for the animation library the site already uses. | No scripts. The docs search needs the hosted MCP server `https://mcp.motion.dev` (free, no account). The best-practice files work without it. Audits and premium examples need the paid Motion+ plan. |
| 4 | **gsap-core, gsap-timeline, gsap-scrolltrigger, gsap-react, gsap-plugins, gsap-performance** (GreenSock, official) | github.com/greensock/gsap-skills (15.7k, MIT) | For Apple-style scroll storytelling: pinned, scrubbed sections, and SplitText letter reveals for the big headings. It enforces `useGSAP` cleanup, scoped selectors and animating cheap properties. GSAP 3.15 is now free, all plugins included. Only needed if GSAP is added next to Motion. | None. Markdown only, about 1,600 lines across the six. |
| 5 | **vercel-react-best-practices, vercel-react-view-transitions, web-design-guidelines** (Vercel) | github.com/vercel-labs/agent-skills (31.6k, MIT in README and frontmatter; no LICENSE file) | About 70 React/Next performance rules (async waterfalls, bundle size, RSC boundaries), which matter on an animation-heavy site. The `<ViewTransition>` guide gives native page transitions in the App Router and covers Next specifics such as `transitionTypes` on `<Link>`. `web-design-guidelines` audits UI and accessibility and reports `file:line` findings. | No scripts. `react-best-practices` has 76 files (a `rules/*.md` folder). `web-design-guidelines` downloads its rules at runtime from `raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md` (verified 200). |
| 6 | **seo-schema, seo-local, seo-hreflang, seo-content-brief, seo-programmatic, seo-plan**, plus `seo/references/` (AgriciDaniel/claude-seo) | github.com/AgriciDaniel/claude-seo (17.8k, MIT, updated today) | Covers the SEO work the founder asked for: blog content briefs, programmatic industry pages without thin content, local SEO for the Calicut office (Google Business Profile, NAP, LocalBusiness schema), hreflang for India plus the GCC, JSON-LD schema, and an agency SEO plan template (`assets/agency.md`). | This subset has no scripts. The full plugin has 61 Python scripts, a PostToolUse hook that runs Python on every Edit/Write, and Google API dependencies, so I left it out. Two leftover script references (`seo-schema` line 19, `seo-programmatic` line 119) point at `${CLAUDE_PLUGIN_ROOT}/scripts/claude-seo` and will just be skipped. `seo-schema` and `seo-local` read `../seo/references/*`, so that folder is copied too. |
| 7 | **core-web-vitals, performance, accessibility, web-quality-audit** (Addy Osmani) | github.com/addyosmani/web-quality-skills (2.9k, MIT) | Keeps a heavy-animation site fast and accessible: LCP, INP and CLS for large hero video and images, WCAG 2.2 and reduced motion. It's the audit pass before launch. | `web-quality-audit/scripts/analyze.sh` (113 lines): a local grep scan, no network, harmless. I skipped its `seo` skill because the name clashes with the `seo/` folder from #6. |
| 8 | **webapp-testing** (Anthropic) | github.com/anthropics/skills (Apache-2.0, official) | Covers "localhost the project, verify the entire UI". It uses Python Playwright to start `npm run dev`, take screenshots at desktop and mobile widths, and capture console errors. | `scripts/with_server.py` (runs server commands via `subprocess.Popen(shell=True)`, local only), plus `examples/*.py`. It needs `pip3 install playwright && python3 -m playwright install chromium`. **Python Playwright is not installed on this machine**, which has Python 3.9.6. |

Exact SKILL.md paths, all verified 200:
- `anthropics/skills`:
  - `skills/frontend-design/SKILL.md`
  - `skills/webapp-testing/SKILL.md`
  - The same frontend-design file is also at `anthropics/claude-code/plugins/frontend-design/skills/frontend-design/SKILL.md`, byte-for-byte identical.
- `emilkowalski/skills`: `skills/{apple-design,emil-design-eng,animate,review-animations,improve-animations,animation-vocabulary}/SKILL.md`. Extra files: `animate/RECIPES.md`, `review-animations/STANDARDS.md`, `improve-animations/AUDIT.md` and `improve-animations/PLAN-TEMPLATE.md`.
- `motiondivision/ai-kit`: `plugins/motion/skills/motion/SKILL.md`. Extra folders: `best-practices/`, `codex/`, `css-spring/`, `performance-audit/`, `transition-preview/`.
- `greensock/gsap-skills`: `skills/gsap-{core,timeline,scrolltrigger,react,plugins,performance}/SKILL.md`
- `vercel-labs/agent-skills`: `skills/{react-best-practices,react-view-transitions,web-design-guidelines}/SKILL.md`
- `AgriciDaniel/claude-seo`: `skills/{seo-schema,seo-local,seo-hreflang,seo-content-brief,seo-programmatic,seo-plan}/SKILL.md` and `skills/seo/references/`
- `addyosmani/web-quality-skills`: `skills/{core-web-vitals,performance,accessibility,web-quality-audit}/SKILL.md`

---

## 2. Install commands

Each repo is fetched at the exact commit I reviewed. The two Vercel skills are copied into folders named after their `name:` field (`vercel-react-best-practices`, `vercel-react-view-transitions`), as the Agent Skills spec requires. The script is also saved at `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/install-skills.sh`.

```bash
#!/usr/bin/env bash
set -euo pipefail
PROJ="${PROJ:-/Users/althameem/Marketlube website}"
SK="$PROJ/.claude/skills"
TMP="$(mktemp -d)"
mkdir -p "$SK"
fetch() { # owner/repo  sha  dir  -- pinned shallow fetch of the exact reviewed commit
  git init -q "$TMP/$3"
  git -C "$TMP/$3" remote add origin "https://github.com/$1.git"
  git -C "$TMP/$3" fetch -q --depth 1 origin "$2"
  git -C "$TMP/$3" checkout -q FETCH_HEAD
}
# 1 + 8  Anthropic
fetch anthropics/skills 33375500bcea98d610eb30ce10ac4e59b89c390d anthropic
cp -R "$TMP/anthropic/skills/frontend-design" "$SK/"
cp -R "$TMP/anthropic/skills/webapp-testing" "$SK/"
# 2  Emil Kowalski (Apple design + motion craft)
fetch emilkowalski/skills d16ebe60d09a5ba2afcb7054ede9d0a10c9f6128 emil
for s in apple-design emil-design-eng animate review-animations improve-animations animation-vocabulary; do cp -R "$TMP/emil/skills/$s" "$SK/"; done
# 3  Motion (official)
fetch motiondivision/ai-kit d1c5c26f424adfd47c112d894e9d424b57338c7e motion
cp -R "$TMP/motion/plugins/motion/skills/motion" "$SK/"
# 4  GSAP (official)
fetch greensock/gsap-skills aed9cfd3277740755f6bfc1155c7aa645403b760 gsap
for s in gsap-core gsap-timeline gsap-scrolltrigger gsap-react gsap-plugins gsap-performance; do cp -R "$TMP/gsap/skills/$s" "$SK/"; done
# 5  Vercel
fetch vercel-labs/agent-skills 063bee94c3f4df8453406c830b0a7df0f2860278 vercel
cp -R "$TMP/vercel/skills/react-best-practices"   "$SK/vercel-react-best-practices"
cp -R "$TMP/vercel/skills/react-view-transitions" "$SK/vercel-react-view-transitions"
cp -R "$TMP/vercel/skills/web-design-guidelines"  "$SK/"
# 6  SEO subset (script-free) + shared references
fetch AgriciDaniel/claude-seo e77e783e38eeb738424eb72117abbd2dacdd88af seo
for s in seo-schema seo-local seo-hreflang seo-content-brief seo-programmatic seo-plan; do cp -R "$TMP/seo/skills/$s" "$SK/"; done
mkdir -p "$SK/seo" && cp -R "$TMP/seo/skills/seo/references" "$SK/seo/" && cp "$TMP/seo/LICENSE" "$SK/seo/LICENSE"
# 7  Web quality
fetch addyosmani/web-quality-skills afa8da942115f2961fdbfa80807ea0b232ff6c00 wq
for s in core-web-vitals performance accessibility web-quality-audit; do cp -R "$TMP/wq/skills/$s" "$SK/"; done
rm -rf "$TMP"
ls "$SK"
```

These supporting steps are separate from the skills, and each one is optional:

```bash
# Python Playwright for webapp-testing (#8)
pip3 install playwright && python3 -m playwright install chromium
# Motion docs-search MCP server (#3); free, no account
claude mcp add --transport http motion https://mcp.motion.dev
# Only if GSAP is adopted (#4); GSAP uses its own no-charge license and is free for commercial use
npm i gsap @gsap/react
```

For **version-matched Next.js docs**, `next-best-practices` no longer exists as a skill. Next 16.3 and later writes `AGENTS.md`/`CLAUDE.md` itself when `next dev` runs. On 16.2.10, either run `npx @next/codemod@canary agents-md`, or add one line to `CLAUDE.md` pointing Claude at `node_modules/next/dist/docs/`.

Start a new Claude Code session after installing so the skills are picked up.

Shorter alternatives that are less reviewable: `npx skills add <owner/repo> --skill <name> --agent claude-code` (vercel-labs/skills CLI v1.7.0, MIT), or `/plugin marketplace add anthropics/skills` with `greensock/gsap-skills` and `emilkowalski/skills` as further marketplaces.

---

## 3. Review before installing

- **`webapp-testing/scripts/with_server.py`** runs whatever `--server` command it's given with `shell=True`. It's harmless, but only give it commands you trust, such as `npm run dev`.
- **`web-design-guidelines`** downloads its rules from GitHub every time it runs. That file comes from Vercel's official repo, but it's still remote instructions and needs WebFetch.
- **`web-quality-audit/scripts/analyze.sh`** is a local grep scan. I read it and it's fine.
- **The Motion skill** calls a remote MCP server (`mcp.motion.dev`). The `npx motion-ai` installer rewrites MCP config files and is not needed if you copy the skill by hand as above.
- **Not recommended without a separate review:**
  - `pbakaus/impeccable`: its launcher downloads a native binary into `~/.impeccable/bin` (it does check a sha256), `npx impeccable install` adds project hooks, and "live" mode injects a script into your localhost page.
  - The full `claude-seo` plugin or its `install.sh`: 61 Python scripts, a PostToolUse hook on every Edit/Write, and Google/DataForSEO credentials.

---

## 4. Considered but not shortlisted

| Candidate | Repo / path | Verdict |
|---|---|---|
| taste-skill (`design-taste-frontend`, `redesign-existing-projects`, `high-end-visual-design`) | leonxlnx/taste-skill → `skills/taste-skill/SKILL.md`, `skills/redesign-skill/SKILL.md`, `skills/soft-skill/SKILL.md` (90.7k, MIT, Markdown only, about 530K installs) | **First alternate** if frontend-design's output feels generic. It has strong premium patterns for Next and Motion. But `taste-skill` is 1,206 lines and overlaps with #1, and its rules discourage blue glows and gradient text unless the brief asks (see section 5). Install at most one of these as a primary design skill. |
| ui-ux-pro-max | nextlevelbuilder/ui-ux-pro-max-skill → `.claude/skills/ui-ux-pro-max/SKILL.md` (131k, MIT) | Good, but data-driven: 3.6 MB of CSV data plus Python search scripts. I checked the scripts and they have no network or subprocess calls. Its commands use `${CLAUDE_PLUGIN_ROOT}/.claude/skills/...`, so a manual copy needs `sed -i '' 's#\${CLAUDE_PLUGIN_ROOT}/\.claude/skills/ui-ux-pro-max#.claude/skills/ui-ux-pro-max#g' SKILL.md`. Or install it as a plugin with `/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill`. It adds little once the style is already fixed. |
| impeccable | pbakaus/impeccable → `.claude/skills/impeccable/SKILL.md` (71.9k, Apache-2.0) | Very capable, with 20+ subcommands (polish, animate, audit…). Left out because of the binary download and hooks noted in section 3. |
| next-dev-loop | vercel/next.js@canary → `skills/next-dev-loop/SKILL.md` | Good for runtime checking, but **needs Next 16.3+ with Turbopack** and `agent-browser` ≥0.31.1. Worth it only if you upgrade to 16.3.6. |
| web-artifacts-builder | anthropics/skills | It builds claude.ai artifacts with Vite, shadcn and a single-file bundle, and its scripts install pnpm globally. Not for a Next app. |
| theme-factory, canvas-design, brand-guidelines, algorithmic-art | anthropics/skills | theme-factory's preset palettes don't fit a fixed brand. canvas-design makes PNG/PDF art and ships 5.5 MB of fonts. brand-guidelines applies **Anthropic's** own brand. None of them fit. |
| Apple DESIGN.md (not a skill) | VoltAgent/awesome-design-md → `design-md/apple/DESIGN.md` (118k, MIT) | Useful as a *reference* for Apple's spacing rhythm, alternating light and dark tiles, and breakpoints (1440, 1068, 833, 734 px). If used, swap SF Pro for Poppins and use Marketlube's palette. Don't copy Apple's branding. |
| Owl-Listener/designer-skills (2.8k), CloudAI-X/threejs-skills (3.4k), kylezantos/design-motion-principles (1.1k) | — | Covered better by the picks above. threejs is only worth it for a WebGL shader hero. |

Already installed globally and worth noting: the `higgsfield-*` skills in `~/.claude/skills` can generate the portfolio placeholder images and mockups the founder asked for.

---

## 5. Conflicts with the brief: tell Claude "the brief wins"

- **frontend-design** treats these as defaults to avoid:
  - "a big number with a small label, supporting stats, and a gradient accent"
  - "a near-black background with a single bright … accent"
  - ALL-CAPS eyebrow labels
  - 01/02/03 numbering on content that isn't a sequence

  It also says the brief's own words always win. So keep the black-to-blue gradient and Poppins, and avoid the other defaults.
- **taste-skill** (if used) discourages the "AI purple / blue glow" look and gradient text on large headers unless the brand asks for it. Its override clause covers this brand. `soft-skill` bans Inter and Roboto, not Poppins.
- **gsap-react** says "recommend GSAP … unless the user has chosen another library". The site uses Motion, so use Motion for UI and micro-interactions and GSAP only for pinned or scrubbed scroll sequences. Don't run both on the same element.
- **`seo-hreflang`** only helps if the site actually has separate India and GCC URL variants. Otherwise use it only to confirm that no hreflang is needed.

---

Sources:
- [anthropics/skills](https://github.com/anthropics/skills)
- [anthropics/claude-code frontend-design plugin](https://github.com/anthropics/claude-code/tree/main/plugins/frontend-design)
- [skills.sh leaderboard](https://skills.sh/)
- [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills)
- [vercel-labs/next-skills (moved notice)](https://github.com/vercel-labs/next-skills)
- [greensock/gsap-skills](https://github.com/greensock/gsap-skills)
- [Motion AI Kit install](https://motion.dev/docs/ai-kit-install)
- [Motion AI Kit](https://motion.dev/docs/ai-kit)
- [emilkowalski/skills](https://github.com/emilkowalski/skills)
- [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- [pbakaus/impeccable](https://github.com/pbakaus/impeccable)
- [leonxlnx/taste-skill](https://github.com/leonxlnx/taste-skill)
- [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo/tree/main)
- [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills)
- [VoltAgent/awesome-design-md](https://github.com/voltagent/awesome-design-md)
- [Composio – top design skills](https://composio.dev/content/top-design-skills)
- [Chase AI – frontend design skills](https://www.chaseai.io/blog/claude-code-frontend-design-skills)
- [Composio – top Claude skills](https://composio.dev/content/top-claude-skills)
- [Firecrawl – best Claude Code skills](https://www.firecrawl.dev/blog/best-claude-code-skills)