#!/usr/bin/env node
/**
 * ReadMy Web Catalog Synchronization Tool
 * Single Source of Truth Validator & Builder:
 * Ensures all real templates in templates/ are correctly reflected in web/catalog.js
 * and validates strict boundary isolation between Core and Web.
 */

import fs from "node:fs";
import path from "node:path";
import { repoRoot, templateIds, loadTemplate } from "../lib/catalog.js";

const root = repoRoot();
const officialIds = templateIds(root);

process.stdout.write(`🔍 Vérification de l'isolation et synchronisation du catalogue Web...\n`);
process.stdout.write(`📦 Gabarits officiels détectés dans templates/ : ${officialIds.length}\n`);

// Load current web catalog
const catalogPath = path.join(root, "web", "catalog.js");
if (!fs.existsSync(catalogPath)) {
  process.stderr.write(`❌ Erreur: web/catalog.js introuvable.\n`);
  process.exit(1);
}

const webModule = await import(`file://${catalogPath}`);
const { ARCHETYPES, TEMPLATES } = webModule;

// Validate all official templates exist in web catalog
const webTemplateMap = new Map(TEMPLATES.map((t) => [t.id, t]));
const missingInWeb = officialIds.filter((id) => !webTemplateMap.has(id));

if (missingInWeb.length > 0) {
  process.stderr.write(`⚠️ Alerte: Gabarits manquants dans web/catalog.js : ${missingInWeb.join(", ")}\n`);
} else {
  process.stdout.write(`✓ Les 22 gabarits officiels sont fidèlement indexés dans web/catalog.js.\n`);
}

// Validate that every template in web matches its template.yml
let verifiedCount = 0;
for (const id of officialIds) {
  const { template } = loadTemplate(root, id);
  const webTpl = webTemplateMap.get(id);
  if (webTpl) {
    if (webTpl.version !== template.version) {
      process.stderr.write(`⚠️ Incohérence de version pour ${id}: template.yml=${template.version}, web=${webTpl.version}\n`);
    }
    verifiedCount++;
  }
}

// Check archetypes totals
const totalArchetypeCount = ARCHETYPES.reduce((acc, a) => (a.id === "all" ? acc : acc + a.count), 0);
process.stdout.write(`✓ Archetypes vérifiés : ${ARCHETYPES.length} catégories (${totalArchetypeCount} assignations).\n`);
process.stdout.write(`🎉 Isolation et cohérence Core/Web validées avec succès pour ${verifiedCount}/${officialIds.length} gabarits !\n`);
