#!/usr/bin/env node
import { pathToFileURL } from "node:url";
import { analyzeVisualUniqueness } from "../lib/visual-audit.js";

export function formatVisualAudit(audit) {
  const lines = [
    `Visual uniqueness audit: ${audit.templateCount} templates`,
    `Similarity threshold: ${(audit.threshold * 100).toFixed(0)}%`,
    "",
    "Most similar pairs:",
  ];
  for (const comparison of audit.comparisons.slice(0, 10)) {
    const status = comparison.similarity >= audit.threshold ? "  CONFLICT" : "";
    lines.push(
      `  ${comparison.first} / ${comparison.second}: ${(comparison.similarity * 100).toFixed(1)}%${status}`,
    );
  }
  if (audit.conflicts.length === 0) {
    lines.push("", "visual uniqueness: ok");
  } else {
    lines.push("", `${audit.conflicts.length} pair(s) exceed the visual similarity threshold.`);
  }
  return `${lines.join("\n")}\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const audit = analyzeVisualUniqueness();
  process.stdout.write(formatVisualAudit(audit));
  if (audit.conflicts.length > 0) process.exitCode = 1;
}
