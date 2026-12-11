import { PrimeWorkerPool } from "../workers/worker-pool.js";

async function main(): Promise<void> {
  const POOL_SIZE = 4;
  const TASK_COUNT = 8;
  const RANGE_SIZE = 500_000;

  const pool = new PrimeWorkerPool(POOL_SIZE);

  try {
    console.log(`Starting Worker Pool with ${POOL_SIZE} workers.`);
    console.log(`Submitting ${TASK_COUNT} tasks.`);

    const startedAt = performance.now();

    const tasks = Array.from({ length: TASK_COUNT }, (_, index) => {
      const start = index * RANGE_SIZE + 2;
      const end = (index + 1) * RANGE_SIZE + 1;

      return pool.execute(start, end);
    });

    const results = await Promise.all(tasks);

    const totalDurationMs = performance.now() - startedAt;
    const totalPrimeCount = results.reduce(
      (total, result) => total + result.count,
      0,
    );

    console.table(
      results.map((result) => ({
        taskId: result.taskId,
        workerId: result.workerId,
        range: `${result.start} - ${result.end}`,
        primeCount: result.count,
        durationMs: result.durationMs.toFixed(2),
      })),
    );

    console.log({
      poolSize: POOL_SIZE,
      taskCount: results.length,
      totalPrimeCount,
      totalDurationMs: totalDurationMs.toFixed(2),
    });
  } finally {
    await pool.close();
    console.log("Worker Pool closed.");
  }
}

main().catch((error: unknown) => {
  console.error("Worker Pool demonstration failed:", error);
  process.exitCode = 1;
});
