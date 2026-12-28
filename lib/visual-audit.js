import { loadRegistry, loadTemplate, loadTokens, repoRoot, templateIds } from "./catalog.js";
import { renderTemplate } from "./render.js";

export const MAX_VISUAL_SIMILARITY = 0.5;

const WEIGHTS = {
  theme: 0.2,
  banner: 0.25,
  projects: 0.1,
  components: 0.1,
  componentOrder: 0.2,
  markup: 0.15,
};

function jaccard(left, right) {
  const unionSize = new Set([...left, ...right]).size;
  if (unionSize === 0) return 1;
  let intersectionSize = 0;
  for (const item of left) {
    if (right.has(item)) intersectionSize += 1;
  }
  return intersectionSize / unionSize;
}

function cosine(left, right) {
  let dot = 0;
  let leftLength = 0;
  let rightLength = 0;
  for (const value of Object.values(left)) leftLength += value ** 2;
  for (const value of Object.values(right)) rightLength += value ** 2;
  for (const [key, value] of Object.entries(left)) dot += value * (right[key] ?? 0);
  if (leftLength === 0 || rightLength === 0) return 1;
  return dot / Math.sqrt(leftLength * rightLength);
}

function markupFeatures(markdown) {
  const counts = {};
  for (const match of markdown.matchAll(/<([a-z][a-z0-9:-]*)\b[^>]*>/gi)) {
    const tag = match[1].toLowerCase();
    counts[tag] = (counts[tag] ?? 0) + 1;
  }
  return counts;
}

function componentOrder(components) {
  return new Set(components.slice(1).map((component, index) => `${components[index]}>${component}`));
}

function signature(template, markdown) {
  return {
    theme: template.theme,
    banner: template.banner,
    projects: template.projects,
    components: new Set(template.components),
    componentOrder: componentOrder(template.components),
    markup: markupFeatures(markdown),
  };
}

export function visualSimilarity(templateA, markdownA, templateB, markdownB) {
  const left = signature(templateA, markdownA);
  const right = signature(templateB, markdownB);
  return (
    WEIGHTS.theme * Number(left.theme === right.theme) +
    WEIGHTS.banner * Number(left.banner === right.banner) +
    WEIGHTS.projects * Number(left.projects === right.projects) +
    WEIGHTS.components * jaccard(left.components, right.components) +
    WEIGHTS.componentOrder * jaccard(left.componentOrder, right.componentOrder) +
    WEIGHTS.markup * cosine(left.markup, right.markup)
  );
}

export function analyzeVisualUniqueness(root = repoRoot(), threshold = MAX_VISUAL_SIMILARITY) {
  const tokens = loadTokens(root);
  const registry = loadRegistry(root);
  const entries = templateIds(root).map((id) => {
    const { template, profile } = loadTemplate(root, id);
    const rendered = renderTemplate(template, profile, tokens, registry);
    return { id, template: rendered.template, markdown: rendered.markdown };
  });
  const comparisons = [];
  for (let left = 0; left < entries.length; left += 1) {
    for (let right = left + 1; right < entries.length; right += 1) {
      const a = entries[left];
      const b = entries[right];
      comparisons.push({
        first: a.id,
        second: b.id,
        similarity: visualSimilarity(a.template, a.markdown, b.template, b.markdown),
      });
    }
  }
  comparisons.sort((a, b) => b.similarity - a.similarity || a.first.localeCompare(b.first) || a.second.localeCompare(b.second));
  return {
    templateCount: entries.length,
    threshold,
    comparisons,
    conflicts: comparisons.filter((comparison) => comparison.similarity >= threshold),
  };
}
