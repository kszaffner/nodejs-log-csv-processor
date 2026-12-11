import { Worker } from "node:worker_threads";
import type {
  PrimeResult,
  PrimeTask,
  WorkerRequest,
  WorkerResponse,
} from "./worker-protocol.js";

type PendingTask = {
  task: PrimeTask;
  resolve: (result: PrimeResult) => void;
  reject: (error: Error) => void;
};

type WorkerSlot = {
  worker: Worker;
  workerId: number;
  currentTask: PendingTask | null;
  failed: boolean;
};

export class PrimeWorkerPool {
  private workers: WorkerSlot[] = [];
  private queue: PendingTask[] = [];
  private nextTaskId = 1;
  private isClosing = false;

  constructor(private readonly poolSize: number) {
    if (!Number.isInteger(poolSize) || poolSize < 1) {
      throw new Error("Pool size must be a positive integer.");
    }

    for (let workerId = 1; workerId <= poolSize; workerId++) {
      this.createWorker(workerId);
    }
  }

  execute(start: number, end: number): Promise<PrimeResult> {
    if (this.isClosing) {
      return Promise.reject(new Error("Worker pool is closing."));
    }

    if (
      !Number.isSafeInteger(start) ||
      !Number.isSafeInteger(end) ||
      start < 0 ||
      end < start
    ) {
      return Promise.reject(new Error("Invalid task range."));
    }

    return new Promise((resolve, reject) => {
      const task: PrimeTask = {
        id: this.nextTaskId++,
        start,
        end,
      };

      this.queue.push({ task, resolve, reject });
      this.dispatch();
    });
  }

  private createWorker(workerId: number): void {
    const worker = new Worker(
      new URL("./prime-worker.js", import.meta.url),
      {
        workerData: { workerId },
      },
    );

    const slot: WorkerSlot = {
      worker,
      workerId,
      currentTask: null,
      failed: false,
    };

    this.workers.push(slot);

    worker.on("message", (message: WorkerResponse) => {
      this.handleMessage(slot, message);
    });

    worker.on("error", (error: Error) => {
      this.replaceWorker(slot, error);
    });

    worker.on("exit", (code: number) => {
      if (!this.isClosing && !slot.failed) {
        this.replaceWorker(
          slot,
          new Error(`Worker ${workerId} exited unexpectedly with code ${code}.`),
        );
      }
    });
  }

  private dispatch(): void {
    if (this.isClosing) return;

    for (const slot of this.workers) {
      if (slot.failed || slot.currentTask !== null) continue;

      const pendingTask = this.queue.shift();

      if (!pendingTask) return;

      slot.currentTask = pendingTask;

      const request: WorkerRequest = {
        type: "run",
        task: pendingTask.task,
      };

      try {
        slot.worker.postMessage(request);
      } catch (error: unknown) {
        this.replaceWorker(
          slot,
          error instanceof Error ? error : new Error("Failed to send task."),
        );
      }
    }
  }

  private handleMessage(
    slot: WorkerSlot,
    message: WorkerResponse,
  ): void {
    if (slot.failed || this.isClosing) return;

    const pendingTask = slot.currentTask;

    if (!pendingTask || pendingTask.task.id !== message.taskId) {
      this.replaceWorker(
        slot,
        new Error(`Unexpected response from Worker ${slot.workerId}.`),
      );
      return;
    }

    slot.currentTask = null;

    if (message.type === "success") {
      pendingTask.resolve({
        taskId: message.taskId,
        workerId: message.workerId,
        ...message.result,
      });
    } else {
      pendingTask.reject(new Error(message.errorMessage));
    }

    this.dispatch();
  }

  private replaceWorker(slot: WorkerSlot, error: Error): void {
    if (slot.failed || this.isClosing) return;

    slot.failed = true;

    if (slot.currentTask) {
      slot.currentTask.reject(error);
      slot.currentTask = null;
    }

    this.workers = this.workers.filter(
      (workerSlot) => workerSlot !== slot,
    );

    void slot.worker.terminate();

    if (!this.isClosing) {
      this.createWorker(slot.workerId);
    }

    this.dispatch();
  }

  async close(): Promise<void> {
    if (this.isClosing) return;

    this.isClosing = true;

    const closingError = new Error("Worker pool was closed.");

    for (const pendingTask of this.queue) {
      pendingTask.reject(closingError);
    }

    this.queue = [];

    const workers = this.workers;
    this.workers = [];

    for (const slot of workers) {
      if (slot.currentTask) {
        slot.currentTask.reject(closingError);
        slot.currentTask = null;
      }
    }

    await Promise.all(
      workers.map((slot) => slot.worker.terminate()),
    );
  }
}
