import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "THE FRIDGE-RAID OATCAKE\n" +
  "One pan, ten minutes, about 25g protein.\n" +
  "\n" +
  "INGREDIENTS (1 serving)\n" +
  "- 2 eggs\n" +
  "- 50g oats\n" +
  "- 4 tbsp Greek yogurt\n" +
  "- 80g frozen mixed veg\n" +
  "- 2 tsp oil\n" +
  "- Salt, pepper, pinch of paprika\n" +
  "\n" +
  "STEPS\n" +
  "1. Heat 1 tsp oil in a pan over medium heat. Fry the frozen veg 1 minute until thawed, then scoop out.\n" +
  "2. Whisk the eggs, oats, yogurt, salt, pepper and paprika in a bowl. Stir in the veg.\n" +
  "3. Add the remaining oil to the pan. Pour in the mix and flatten into a thick round.\n" +
  "4. Fry 3-4 minutes until the base is golden and set. Flip and fry 2-3 minutes more.\n" +
  "5. Slide onto a plate and eat hot — crispy outside, soft inside.";

// Self-check the competition gate before writing anything: the entry must be
// valid UTF-8, 1-1000 characters, and not only white space.
if (Buffer.from(RECIPE, "utf8").toString("utf8") !== RECIPE) {
  throw new Error("entry recipe fails the gate: not valid UTF-8");
}
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(
    `entry recipe fails the gate: ${RECIPE.length} characters, must be 1-1000`,
  );
}
if (!RECIPE.trim()) {
  throw new Error("entry recipe fails the gate: only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE, "utf8");
