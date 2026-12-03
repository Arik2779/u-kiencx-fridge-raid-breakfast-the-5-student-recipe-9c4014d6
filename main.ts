// Fridge-Raid Power Scramble — a 10-minute, high-protein student breakfast.
// Node 22, no dependencies, no network. Deterministic: writes the same
// recipe text to /output/entry.txt on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `FRIDGE-RAID POWER SCRAMBLE
The 10-minute breakfast that eats like a dare and cooks like a dream: fluffy eggy oats, garlicky spinach, cool yogurt, hot toast. One pan, one hungry student.

Serves 1 - about 10 minutes - about 30g protein per serving

Ingredients
- 2 eggs
- 40g rolled oats
- 100g Greek yogurt
- 1 slice bread
- 50g frozen spinach
- 1 tsp oil
- Salt (a pinch), pepper (a pinch) and chilli flakes (a pinch)

Steps
1. Toast the bread in a dry pan over medium heat, 1 minute a side. Set aside.
2. Add the oil, then the frozen spinach. Fry 2 minutes until wilted and hot.
3. Beat the eggs with the oats and a pinch of salt. Pour into the pan.
4. Scramble gently for 2-3 minutes until just set and creamy, not dry.
5. Pile onto the toast, dollop with the yogurt, and season with pepper and chilli flakes. Eat hot.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
