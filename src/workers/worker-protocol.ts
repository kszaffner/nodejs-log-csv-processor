export type PrimeTask = {
  id: number;
  start: number;
  end: number;
};

export type PrimeResult = {
  taskId: number;
  workerId: number;
  start: number;
  end: number;
  count: number;
  durationMs: number;
};

export type WorkerRequest = {
  type: "run";
  task: PrimeTask;
};

export type WorkerResponse =
  | {
      type: "success";
      taskId: number;
      workerId: number;
      result: {
        start: number;
        end: number;
        count: number;
        durationMs: number;
      };
    }
  | {
      type: "failure";
      taskId: number;
      workerId: number;
      errorMessage: string;
    };
