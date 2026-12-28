import assert from "node:assert/strict";
import test from "node:test";
import { analyzeVisualUniqueness, MAX_VISUAL_SIMILARITY, visualSimilarity } from "../lib/visual-audit.js";

test("visual similarity detects identical compositions and distinguishes palette and banner", () => {
  const base = {
    theme: "paper",
    banner: "rule",
    projects: "list",
    components: ["banner", "identity", "projects"],
  };
  const identical = visualSimilarity(base, "<h1>A</h1><ul><li>x</li></ul>", base, "<h1>B</h1><ul><li>y</li></ul>");
  const different = visualSimilarity(
    base,
    "<h1>A</h1><ul><li>x</li></ul>",
    { ...base, theme: "ink", banner: "terminal", components: ["banner", "identity", "metrics", "projects"] },
    "<pre><code>$ whoami</code></pre><table><tr><td>x</td></tr></table>",
  );
  assert.equal(identical, 1);
  assert.ok(different < MAX_VISUAL_SIMILARITY);
});

test("current catalog has no pair at or above the critical visual similarity threshold", () => {
  const audit = analyzeVisualUniqueness();
  assert.equal(audit.templateCount, 22);
  assert.equal(audit.threshold, MAX_VISUAL_SIMILARITY);
  assert.equal(MAX_VISUAL_SIMILARITY, 0.5);
  assert.deepEqual(audit.conflicts, []);
  assert.ok(audit.comparisons.length > 0);
});
