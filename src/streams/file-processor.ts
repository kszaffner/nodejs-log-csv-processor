import { createReadStream } from "node:fs";
import path from "node:path";
import { Writable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { parse } from "csv-parse";
import { createRecordNormalizer } from "./normalize-record.js";
import type { NormalizedRecordResult } from "./normalize-record.js";
import {
  resolveInputFilePath,
  resolveOutputFilePath,
} from "../utils/safe-path.js";
import { writeFileAtomically } from "../utils/write-file-atomically.js";

type Stats = {
  totalRecords: number;
  validRecords: number;
  invalidRecords: number;
  activeRecords: number;
  inactiveRecords: number;
  invalidReasons: Record<string, number>;
};

function formatMemory(bytes: number): string {
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

function usage(): string {
  return "Usage: npm start -- <input.csv> <report.json>\nPaths are relative to the data/ directory.";
}

async function main(): Promise<void> {
  const [inputArgument, outputArgument, ...extraArguments] =
    process.argv.slice(2);

  if (!inputArgument || !outputArgument || extraArguments.length > 0) {
    throw new Error(usage());
  }

  // CLI path contract: both paths are relative to <cwd>/data.
  const dataDirectory = path.resolve(process.cwd(), "data");

  const inputPath = await resolveInputFilePath(dataDirectory, inputArgument);

  const outputPath = await resolveOutputFilePath(dataDirectory, outputArgument);

  if (inputPath === outputPath) {
    throw new Error("Input and report paths must be different files.");
  }

  const stats: Stats = {
    totalRecords: 0,
    validRecords: 0,
    invalidRecords: 0,
    activeRecords: 0,
    inactiveRecords: 0,
    invalidReasons: {},
  };

  const reporter = new Writable({
    objectMode: true,
    write(result: NormalizedRecordResult, _encoding, callback) {
      stats.totalRecords++;

      if (!result.valid) {
        stats.invalidRecords++;
        for (const reason of result.errors) {
          stats.invalidReasons[reason] =
            (stats.invalidReasons[reason] ?? 0) + 1;
        }
        callback();
        return;
      }

      stats.validRecords++;
      if (result.record.status === "ACTIVE") stats.activeRecords++;
      if (result.record.status === "INACTIVE") stats.inactiveRecords++;
      callback();
    },
  });

  const memoryBefore = process.memoryUsage();
  const peakMemory = {
    rss: memoryBefore.rss,
    heapUsed: memoryBefore.heapUsed,
    external: memoryBefore.external,
  };
  const memoryMonitor = setInterval(() => {
    const current = process.memoryUsage();
    peakMemory.rss = Math.max(peakMemory.rss, current.rss);
    peakMemory.heapUsed = Math.max(peakMemory.heapUsed, current.heapUsed);
    peakMemory.external = Math.max(peakMemory.external, current.external);
  }, 10);

  const startedAt = performance.now();
  try {
    await pipeline(
      createReadStream(inputPath),
      parse({ columns: true, skip_empty_lines: true }),
      createRecordNormalizer(),
      reporter,
    );

    await writeFileAtomically(
      outputPath,
      `${JSON.stringify(stats, null, 2)}\n`,
    );
  } finally {
    clearInterval(memoryMonitor);
  }

  const elapsedMs = performance.now() - startedAt;
  console.log(
    `Processed ${stats.totalRecords} records in ${elapsedMs.toFixed(2)} ms`,
  );
  console.log(`Report: ${path.relative(process.cwd(), outputPath)}`);
  console.log("Statistics:", stats);
  console.log("Peak sampled memory:", {
    rss: formatMemory(peakMemory.rss),
    heapUsed: formatMemory(peakMemory.heapUsed),
    external: formatMemory(peakMemory.external),
  });
}

try {
  await main();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`CSV processing failed: ${message}`);
  process.exitCode = 1;
}
