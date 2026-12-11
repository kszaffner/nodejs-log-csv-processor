import { Worker } from "node:worker_threads";

type PrimeWorkerResult = {
  start: number;
  end: number;
  count: number;
  durationMs: number;
};

function countPrimes(start: number, end: number): number {
  let count = 0;

  for (let number = start; number <= end; number++) {
    if (number < 2) continue;

    let isPrime = true;

    for (let divisor = 2; divisor * divisor <= number; divisor++) {
      if (number % divisor === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) count++;
  }

  return count;
}

function runWorker(start: number, end: number): Promise<PrimeWorkerResult> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(
      new URL("../workers/prime-worker.js", import.meta.url),
      {
        workerData: { start, end },
      },
    );

    let receivedResult = false;

    worker.once("message", (result: PrimeWorkerResult) => {
      receivedResult = true;
      resolve(result);
    });

    worker.once("error", (error) => {
      reject(error);
    });

    worker.once("exit", (code) => {
      if (code !== 0) {
        reject(new Error(`Worker stopped with exit code ${code}`));
        return;
      }

      if (!receivedResult) {
        reject(new Error("Worker exited without returning a result."));
      }
    });
  });
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main(): Promise<void> {
  const START = 2;
  const END = 2_000_000;

  console.log("Starting Worker Thread demonstration.");

  // Main thread responsiveness indicator.
  const heartbeat = setInterval(() => {
    console.log("[Heartbeat] Main Thread is responsive.");
  }, 250);

  try {
    await delay(500);

    console.log("\n--- Main Thread calculation ---");

    const mainStartedAt = performance.now();

    const mainCount = countPrimes(START, END);

    const mainDuration = performance.now() - mainStartedAt;

    console.log({
      count: mainCount,
      durationMs: mainDuration.toFixed(2),
    });

    console.log("\n--- Worker Thread calculation ---");

    const workerStartedAt = performance.now();

    const workerResult = await runWorker(START, END);

    const workerRoundTripDuration = performance.now() - workerStartedAt;

    console.log({
      count: workerResult.count,
      workerDurationMs: workerResult.durationMs.toFixed(2),
      roundTripDurationMs: workerRoundTripDuration.toFixed(2),
    });

    if (mainCount !== workerResult.count) {
      throw new Error("Main Thread and Worker results do not match.");
    }

    console.log("\nBoth calculations returned the same result.");
  } finally {
    clearInterval(heartbeat);
  }
}

main().catch((error: unknown) => {
  console.error("Worker demonstration failed:", error);
  process.exitCode = 1;
});
