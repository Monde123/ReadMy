#!/usr/bin/env node
import { pathToFileURL } from "node:url";
import { analyzeVisualUniqueness, MAX_VISUAL_SIMILARITY } from "../lib/visual-audit.js";

function pct(value) {
  return `${(value * 100).toFixed(1)}%`;
}

export function formatVisualAudit(audit, { showAll = false, json = false } = {}) {
  if (json) {
    return `${JSON.stringify(audit, null, 2)}\n`;
  }
  const list = showAll ? audit.comparisons : audit.comparisons.slice(0, 12);
  const lines = [
    `Visual uniqueness audit: ${audit.templateCount} templates (${audit.comparisons.length} pairs)`,
    `Similarity threshold: < ${(audit.threshold * 100).toFixed(0)}%`,
    "",
    showAll ? "All template pairs:" : "Most similar pairs:",
  ];
  for (const comparison of list) {
    const status = comparison.similarity >= audit.threshold ? "  CONFLICT" : "";
    const b = comparison.breakdown;
    const detail = b
      ? ` [th:${Math.round(b.theme * 100)} ba:${Math.round(b.banner * 100)} sil:${Math.round((b.silhouette ?? 0) * 100)} lay:${Math.round((b.layout ?? 0) * 100)} var:${(b.variants * 100).toFixed(1)} cp:${(b.components * 100).toFixed(1)} ord:${(b.componentOrder * 100).toFixed(1)} mk:${(b.markup * 100).toFixed(1)}]`
      : "";
    lines.push(
      `  ${comparison.first} / ${comparison.second}: ${pct(comparison.similarity)}${detail}${status}`,
    );
  }
  if (audit.conflicts.length === 0) {
    lines.push("", "visual uniqueness: ok");
  } else {
    lines.push("", `${audit.conflicts.length} pair(s) exceed the visual similarity threshold (< ${(audit.threshold * 100).toFixed(0)}%).`);
  }
  return `${lines.join("\n")}\n`;
}

export function parseVisualAuditArgs(args) {
  const showAll = args.includes("--all");
  const json = args.includes("--json");
  let threshold = MAX_VISUAL_SIMILARITY;
  const idx = args.indexOf("--threshold");
  if (idx !== -1 && args[idx + 1] !== undefined) {
    const parsed = Number(args[idx + 1]);
    if (!Number.isFinite(parsed) || parsed <= 0 || parsed > 1) {
      throw new Error(`Invalid --threshold value "${args[idx + 1]}": expected a number in (0, 1] (e.g. 0.40)`);
    }
    threshold = parsed;
  }
  return { threshold, showAll, json };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { threshold, showAll, json } = parseVisualAuditArgs(process.argv.slice(2));
  const audit = analyzeVisualUniqueness(undefined, threshold);
  process.stdout.write(formatVisualAudit(audit, { showAll, json }));
  if (audit.conflicts.length > 0) process.exitCode = 1;
}
