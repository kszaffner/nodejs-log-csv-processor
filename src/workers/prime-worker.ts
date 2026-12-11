import { parentPort, workerData } from "node:worker_threads";
import type {
  WorkerRequest,
  WorkerResponse,
} from "./worker-protocol.js";

type PrimeWorkerData = {
  workerId: number;
};

const port = parentPort;

if (!port) {
  throw new Error("Worker must be started as a Worker Thread.");
}

const { workerId } = workerData as PrimeWorkerData;

function countPrimes(start: number, end: number): number {
  let count = 0;

  for (let number = start; number <= end; number++) {
    if (number < 2) continue;

    let isPrime = true;

    for (
      let divisor = 2;
      divisor * divisor <= number;
      divisor++
    ) {
      if (number % divisor === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) count++;
  }

  return count;
}

port.on("message", (message: WorkerRequest) => {
  if (message.type !== "run") return;

  const { task } = message;
  const startedAt = performance.now();

  try {
    const count = countPrimes(task.start, task.end);

    const response: WorkerResponse = {
      type: "success",
      taskId: task.id,
      workerId,
      result: {
        start: task.start,
        end: task.end,
        count,
        durationMs: performance.now() - startedAt,
      },
    };

    port.postMessage(response);
  } catch (error: unknown) {
    const response: WorkerResponse = {
      type: "failure",
      taskId: task.id,
      workerId,
      errorMessage:
        error instanceof Error ? error.message : "Unknown worker error",
    };

    port.postMessage(response);
  }
});
