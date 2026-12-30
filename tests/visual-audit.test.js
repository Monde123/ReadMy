import assert from "node:assert/strict";
import test from "node:test";
import {
  analyzeVisualUniqueness,
  MAX_VISUAL_SIMILARITY,
  visualSimilarity,
  visualSimilarityBreakdown,
} from "../lib/visual-audit.js";

test("visual similarity detects identical compositions and distinguishes palette, banner, and variants", () => {
  const base = {
    id: "sample-a",
    theme: "paper",
    banner: "rule",
    projects: "list",
    components: ["banner", "identity", "prose", "projects"],
  };
  const identical = visualSimilarity(base, "<h1>A</h1><ul><li>x</li></ul>", base, "<h1>B</h1><ul><li>y</li></ul>");
  const differentVariants = visualSimilarityBreakdown(
    { ...base, prose_variant: "ai-pipeline", projects_variant: "cards" },
    "<h1>A</h1><pre><code>pipeline</code></pre><table><tr><td>x</td></tr></table>",
    { ...base, id: "sample-b", theme: "emerald", banner: "waveform", prose_variant: "synth-rack", projects_variant: "table" },
    "<h1>B</h1><blockquote>synth</blockquote><ul><li>y</li></ul>",
  );
  assert.equal(identical, 1);
  assert.ok(differentVariants.total < MAX_VISUAL_SIMILARITY);
  assert.equal(differentVariants.theme, 0);
  assert.equal(differentVariants.banner, 0);
  assert.ok(differentVariants.variants < 0.22);
});

test("visual uniqueness threshold is strictly below 50% and catalog has zero conflicts", () => {
  assert.ok(MAX_VISUAL_SIMILARITY < 0.5, `threshold must be strictly < 0.50, got ${MAX_VISUAL_SIMILARITY}`);
  assert.equal(MAX_VISUAL_SIMILARITY, 0.4);
  const audit = analyzeVisualUniqueness();
  assert.ok(audit.templateCount >= 22);
  assert.equal(audit.threshold, MAX_VISUAL_SIMILARITY);
  assert.deepEqual(
    audit.conflicts,
    [],
    `Found ${audit.conflicts.length} pairs >= ${(MAX_VISUAL_SIMILARITY * 100).toFixed(0)}%: ${audit.conflicts
      .slice(0, 5)
      .map((c) => `${c.first}/${c.second} (${(c.similarity * 100).toFixed(1)}%)`)
      .join(", ")}`,
  );
  assert.ok(audit.comparisons.length > 0);
  assert.ok(audit.comparisons[0].breakdown);
});
