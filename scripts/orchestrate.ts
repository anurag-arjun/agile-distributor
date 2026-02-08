#!/usr/bin/env bun
/**
 * orchestrate.ts — Fan out worker-ready task files to parallel Claude agents.
 *
 * Usage:
 *   bun scripts/orchestrate.ts tasks/
 *   bun scripts/orchestrate.ts tasks/ --max-parallel 4
 *   bun scripts/orchestrate.ts tasks/ --dry-run
 *
 * Reads tasks/execution-order.md to determine wave-based execution.
 * Each wave runs tasks in parallel. Next wave starts when current completes.
 */

import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from "fs";
import { join, basename } from "path";
import { $ } from "bun";

const RESULTS_DIR = "results";
const DEFAULT_MAX_PARALLEL = 5;

interface Task {
  filename: string;
  taskId: string;
  wave: number;
  dependencies: string[];
}

interface Wave {
  number: number;
  tasks: Task[];
}

function parseExecutionOrder(tasksDir: string): Wave[] {
  const orderFile = join(tasksDir, "execution-order.md");
  if (!existsSync(orderFile)) {
    console.error(`❌ Missing ${orderFile}. Run task-scoper first.`);
    process.exit(1);
  }

  const content = readFileSync(orderFile, "utf-8");
  const waves: Wave[] = [];
  let currentWave = 0;

  for (const line of content.split("\n")) {
    const waveMatch = line.match(/^##\s+(Independent|Wave\s+(\d+))/i);
    if (waveMatch) {
      currentWave = waveMatch[2] ? parseInt(waveMatch[2]) : 1;
      waves.push({ number: currentWave, tasks: [] });
      continue;
    }

    const taskMatch = line.match(/^-\s+(T\d+-[\w-]+\.md)/);
    if (taskMatch && waves.length > 0) {
      const filename = taskMatch[1];
      const taskId = filename.replace(/\.md$/, "").split("-")[0];
      const depMatch = line.match(/\(requires?\s+(T\d+(?:,\s*T\d+)*)\)/i);
      const dependencies = depMatch
        ? depMatch[1].split(",").map((d) => d.trim())
        : [];

      waves[waves.length - 1].tasks.push({
        filename,
        taskId,
        wave: currentWave,
        dependencies,
      });
    }
  }

  return waves;
}

async function executeTask(
  tasksDir: string,
  task: Task,
  projectDir: string
): Promise<{ taskId: string; success: boolean; duration: number }> {
  const taskFile = join(tasksDir, task.filename);
  const resultFile = join(RESULTS_DIR, `${task.taskId}-result.md`);
  const start = Date.now();

  console.log(`  🚀 Starting ${task.taskId}: ${task.filename}`);

  try {
    const taskContent = readFileSync(taskFile, "utf-8");

    // Launch Claude agent with task content as prompt
    const prompt = [
      `You are executing a worker task. Read the task specification below and implement it.`,
      `Working directory: ${projectDir}`,
      ``,
      `When complete, write your result report to: ${resultFile}`,
      ``,
      `--- TASK SPECIFICATION ---`,
      taskContent,
    ].join("\n");

    const result =
      await $`claude --print "${prompt}" --output-file ${resultFile}`.quiet();

    const duration = (Date.now() - start) / 1000;
    const success = result.exitCode === 0;

    if (success) {
      console.log(`  ✅ ${task.taskId} completed (${duration.toFixed(1)}s)`);
    } else {
      console.log(`  ❌ ${task.taskId} failed (${duration.toFixed(1)}s)`);
      // Write failure result
      writeFileSync(
        resultFile,
        [
          `# ${task.taskId} — FAILED`,
          ``,
          `Exit code: ${result.exitCode}`,
          `Duration: ${duration.toFixed(1)}s`,
          ``,
          `## Error Output`,
          "```",
          result.stderr.toString(),
          "```",
        ].join("\n")
      );
    }

    return { taskId: task.taskId, success, duration };
  } catch (error) {
    const duration = (Date.now() - start) / 1000;
    console.log(`  ❌ ${task.taskId} errored (${duration.toFixed(1)}s)`);

    writeFileSync(
      resultFile,
      [
        `# ${task.taskId} — ERROR`,
        ``,
        `Duration: ${duration.toFixed(1)}s`,
        ``,
        `## Error`,
        "```",
        String(error),
        "```",
      ].join("\n")
    );

    return { taskId: task.taskId, success: false, duration };
  }
}

async function main() {
  const args = process.argv.slice(2);
  const tasksDir = args[0] || "tasks";
  const dryRun = args.includes("--dry-run");
  const maxParallelIdx = args.indexOf("--max-parallel");
  const maxParallel =
    maxParallelIdx >= 0
      ? parseInt(args[maxParallelIdx + 1])
      : DEFAULT_MAX_PARALLEL;

  console.log(`\n🔄 Agile Distributor — Orchestrator\n`);

  // Parse execution order
  const waves = parseExecutionOrder(tasksDir);
  const totalTasks = waves.reduce((sum, w) => sum + w.tasks.length, 0);

  console.log(`📋 Found ${totalTasks} tasks in ${waves.length} waves`);
  console.log(`⚡ Max parallel: ${maxParallel}`);
  console.log(`📁 Results: ${RESULTS_DIR}/\n`);

  for (const wave of waves) {
    console.log(
      `\n═══ Wave ${wave.number}: ${wave.tasks.length} tasks ═══\n`
    );
    for (const task of wave.tasks) {
      const deps =
        task.dependencies.length > 0
          ? ` (after ${task.dependencies.join(", ")})`
          : " (independent)";
      console.log(`  📄 ${task.filename}${deps}`);
    }
  }

  if (dryRun) {
    console.log(`\n🏁 Dry run complete. Would execute ${totalTasks} tasks.`);
    return;
  }

  // Create results directory
  mkdirSync(RESULTS_DIR, { recursive: true });

  const projectDir = process.cwd();
  const allResults: { taskId: string; success: boolean; duration: number }[] =
    [];
  const startTime = Date.now();

  // Execute wave by wave
  for (const wave of waves) {
    console.log(
      `\n🌊 Executing Wave ${wave.number} (${wave.tasks.length} tasks)...\n`
    );

    // Batch tasks into groups of maxParallel
    const batches: Task[][] = [];
    for (let i = 0; i < wave.tasks.length; i += maxParallel) {
      batches.push(wave.tasks.slice(i, i + maxParallel));
    }

    for (const batch of batches) {
      const results = await Promise.all(
        batch.map((task) => executeTask(tasksDir, task, projectDir))
      );
      allResults.push(...results);

      const failures = results.filter((r) => !r.success);
      if (failures.length > 0) {
        console.log(
          `\n⚠️  ${failures.length} task(s) failed in Wave ${wave.number}:`
        );
        for (const f of failures) {
          console.log(`   - ${f.taskId}`);
        }
        console.log(`   Continuing with remaining waves...\n`);
      }
    }
  }

  // Summary
  const totalDuration = (Date.now() - startTime) / 1000;
  const succeeded = allResults.filter((r) => r.success).length;
  const failed = allResults.filter((r) => !r.success).length;

  console.log(`\n${"═".repeat(50)}`);
  console.log(`🏁 Orchestration Complete`);
  console.log(`${"═".repeat(50)}`);
  console.log(`  Total: ${allResults.length} tasks`);
  console.log(`  ✅ Succeeded: ${succeeded}`);
  console.log(`  ❌ Failed: ${failed}`);
  console.log(`  ⏱  Duration: ${totalDuration.toFixed(1)}s`);
  console.log(`  📁 Results: ${RESULTS_DIR}/`);
  console.log(`\nNext steps:`);
  console.log(`  1. Run results-reviewer to check convergence`);
  console.log(`  2. Run quality-gate for each Story`);
  console.log(`  3. Run regression-checker to verify no regressions\n`);

  // Write execution summary
  writeFileSync(
    join(RESULTS_DIR, "execution-summary.md"),
    [
      `# Execution Summary`,
      ``,
      `**Date:** ${new Date().toISOString()}`,
      `**Total tasks:** ${allResults.length}`,
      `**Succeeded:** ${succeeded}`,
      `**Failed:** ${failed}`,
      `**Duration:** ${totalDuration.toFixed(1)}s`,
      `**Waves:** ${waves.length}`,
      ``,
      `## Results`,
      ``,
      `| Task | Status | Duration |`,
      `|------|--------|----------|`,
      ...allResults.map(
        (r) =>
          `| ${r.taskId} | ${r.success ? "✅" : "❌"} | ${r.duration.toFixed(1)}s |`
      ),
    ].join("\n")
  );

  process.exit(failed > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
