# Zealous Learning: research behind the case study (T15)

The case study is `/case-studies/zealous-learning` (`src/content/case-studies.ts`, `zealous` and `ZEALOUS_ADS`). Built 8 Oct 2026 on branch `content/zealous` for push 21. The founder's answers, both rounds, are in `../zealous-founder-answers-2026-10-07.md`.

## What is here

- `media.md`: the media and data inspection (the three reels, the stock shots with teenagers, the encodes, the Meta export). `web.md`: zealouslearning.com, Instagram, Google Maps and parent-side search (business phone numbers removed from this copy). `plan.md`: the planner's plan of 8 Oct, written before the founder's second round.
- `figures.py` with `figures-out.txt`, and `plan_check.py`, `plan_variants.py`, `logo_colour.py`: the inspectors' and planner's re-sums of the export (read only).
- `page_figures.py` with `page-figures-out.txt`: every figure the page prints, recomputed from the export on 8 Oct 2026 (`uv run --quiet --with openpyxl python page_figures.py`). The export stays git-ignored in `source-media/zealous/`.
- `mockup/`: the Instagram phone mockup's sources: `blur-tile9.cjs` (the two guests on the Grand Opening poster), `phone.html` and `render.cjs` (Drillshore's renderer: a 3200 × 1600 master on `#d32626`, one muted headless Chrome) and `crops.html` (the eight tile shapes). The captures themselves stay in the scratchpad: the unblurred ones show children.

## What changed from the plan (founder, 8 Oct 2026, and the build)

- **The whole report period is ours** ("everything in all period was done by us"): the page shows the account's totals with the report's dates (13 Jun 2024 to 4 Oct 2026): 41 campaigns, ₹1,20,466 of media (droppable: `ZEALOUS_ADS.spend`), 772 student enquiries, 138 messaging conversations. No period switch is needed any more.
- **The hiring drive is shown** ("Staff hiring too, we did, you can publish that as well"): 139 job applications at ₹5.48 each for Zealous's own office staff, launched 28 Sep 2026, always apart from the student figures.
- **The scale-up is our team's report** ("we scaled the winner, probably in different ad acounts, which data i dont have"): the page says our team reports scaling the winning video up, and that those figures aren't in this export. No figure, and no claim about which accounts.
- **One cost basis:** a group's cost per enquiry counts every campaign in it, including the two student lead campaigns that brought none (an online Gulf campaign and an August poster campaign, ₹1,695.51). So the student figures are 772 at ₹134.03 (28 campaigns), the six hook campaigns 64.8% of the enquiries for 27.3% of the spend, the other 22 lead campaigns ₹276.72, and the Gulf 18 at ₹810.37 (six campaigns). The plan's ₹131.84, 27.7% and ₹270.49 left those two out while its Gulf figure kept one in.
- **Cuts trimmed for margin:** `gcc-and-india` ends at 9.50 s (reel 03's whip into the stock shot starts at frame 290, about 9.67 s), and the online cut starts at 13.80 s, after the glitch transition's last frame, and is named `online-classes`, not `online-tuition` (no parent-side search phrase in a file name). Contact sheets checked: every first, middle and last frame, and the frames at each edge, show an adult presenter.
- **Tagline without parent-side phrases:** "Malayalam reels and a Meta ads hook test for a tuition brand", following the plan's own rule for the H1 (§2.4), where its draft had "one-to-one tuition".
- **Defaults that stand:** no reel is named Hook 1, 2 or 3; "made by our team", and reel 02's set is never called a Zealous centre; muted cuts only, no whole films; the guests on the Grand Opening poster blurred in the mockup.
