// Tile 9 (the Grand Opening poster): blur the two civic leaders' portraits and their names and titles,
// written to a NEW file so the inspectors' mockup copy stays as it is (plan §1.6, FQ6 default).
const sharp = require("/Users/althameem/Marketlube website/.claude/worktrees/zealous-21/node_modules/sharp");
const path = require("path");
const SRC = path.join(__dirname, "..", "instagram", "ig-clean-nobar-light-a1-mockup.png");
const OUT = path.join(__dirname, "..", "instagram", "ig-clean-nobar-light-a1-mockup-v3.png");
// box read at 1170 x 2532 (crop view-tile9.png at 780,1920): both portraits and the "Chief Guests" block
const BOX = { left: 822, top: 2292, width: 308, height: 108 };
(async () => {
  const patch = await sharp(SRC).extract(BOX).blur(16).toBuffer();
  await sharp(SRC).composite([{ input: patch, left: BOX.left, top: BOX.top }]).png().toFile(OUT);
  await sharp(OUT).extract({ left: 780, top: 1920, width: 390, height: 612 }).png().toFile(path.join(__dirname, "view-tile9-blurred.png"));
  console.log("wrote", OUT);
})();
