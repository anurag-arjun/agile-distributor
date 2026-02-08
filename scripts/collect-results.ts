#!/usr/bin/env bun
/**
 * collect-results.ts — Collects and summarizes results from parallel execution.
 *
 * Usage:
 *   bun scripts/collect-results.ts
 *   bun scripts/collect-results.ts results/
 *
 * Reads all TXXX-result.md files and produces a summary table.
 */

import { readdirSync, readFileSync, existsSync } from "fs";
import { join } from "path";

function main() {
  const resultsDir = process.argv[2] || "results";

  if (!existsSync(resultsDir)) {
    console.error(`❌ Results directory not found: ${resultsDir}`);
    console.error(`   Run orchestrate.ts first.`);
    process.exit(1);
  }

  const files = readdirSync(resultsDir)
    .filter((f) => /^T\d+-.*-result\.md$/.test(f) || /^T\d+-result\.md$/.test(f))
    .sort();

  if (files.length === 0) {
    console.error(`❌ No result files found in ${resultsDir}`);
    process.exit(1);
  }

  console.log(`\n📊 Results Summary (${files.length} tasks)\n`);
  console.log(`| Task | Status | Files Changed | Issues |`);
  console.log(`|------|--------|--------------|--------|`);

  let completed = 0;
  let failed = 0;
  let partial = 0;

  for (const file of files) {
    const content = readFileSync(join(resultsDir, file), "utf-8");
    const taskId = file.split("-")[0];

    // Detect status
    const isFailed = content.includes("FAILED") || content.includes("ERROR");
    const hasUnchecked = content.includes("- [ ]");
    const hasIssues = content.toLowerCase().includes("issues encountered");

    let status: string;
    if (isFailed) {
      status = "❌ Failed";
      failed++;
    } else if (hasUnchecked) {
      status = "⚠️ Partial";
      partial++;
    } else {
      status = "✅ Complete";
      completed++;
    }

    // Count files mentioned
    const fileMatches = content.match(/(?:created|modified|changed).*?(?:`[^`]+`|[\w/.]+\.\w+)/gi);
    const fileCount = fileMatches ? fileMatches.length : "?";

    // Check for issues
    const issueCount = hasIssues ? "Yes" : "None";

    console.log(`| ${taskId} | ${status} | ${fileCount} | ${issueCount} |`);
  }

  console.log(`\n📈 Totals: ${completed} complete, ${partial} partial, ${failed} failed`);

  if (existsSync(join(resultsDir, "convergence-report.md"))) {
    console.log(`\n📋 Convergence report: ${join(resultsDir, "convergence-report.md")}`);
  } else {
    console.log(`\n💡 Run results-reviewer to generate convergence report`);
  }
}

main();
