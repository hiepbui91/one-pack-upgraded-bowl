// One Pack, One Seriously Upgraded Bowl
// Writes the complete upgraded instant-noodle recipe to
// $MAKEFUN_OUTPUT_DIR/entry.txt (gate: 1-1000 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `MISO BUTTER CHICKEN RAMEN
Base: 1 pack instant noodles, sachet kept.
Broth: 400 ml water, 1 tbsp white miso, 1 tsp gochujang, 1 tsp soy sauce, 1 tsp sesame oil, juice of 1/2 lime, 15 g butter.
Protein: 100 g chicken thigh, thinly sliced.
Veg: 60 g shiitake; 40 g spinach; 2 spring onions, sliced.
Egg: 1. Toppings: 1 tbsp crispy garlic, 1 tsp chilli crisp, 1 tsp sesame.
1. Boil water on high; whisk in miso, gochujang, soy, sachet. 2. Add chicken; simmer 3 min medium. 3. Add noodles, shiitake; 3 min medium-high. 4. Boil egg 6.5 min; cool, halve. 5. Stir in spinach 30 sec on low. 6. Bowl up; stir in butter, oil, lime; top with egg, onions, garlic, chilli, sesame. Eat at once.
Variations: (1) Spicy peanut: butter -> 1 tbsp peanut butter, 1 tsp sriracha. (2) Veggie: chicken -> 100 g tofu, fried 2 min a side.
Tips: (1) Cook noodles in broth, not water, to absorb flavour. (2) Butter, lime off the heat: broth stays glossy. (3) Serve at once: noodles drink broth, go soggy fast.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

// Gate check, mirroring the sealed scorer: UTF-8 text, 1-1000 chars, not only whitespace.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000 || RECIPE.trim().length === 0) {
  console.error(`entry invalid: ${chars} characters (gate is 1-1000)`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
