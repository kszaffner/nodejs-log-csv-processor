import { Writable } from "node:stream";
import { once } from "node:events";

const writable = new Writable({
  highWaterMark: 16,

  write(chunk, _encoding, callback) {
    setTimeout(() => {
      console.log("Processed:", chunk.length, "bytes");
      callback();
    }, 100);
  },
});

async function produce() {
  for (let i = 0; i < 10; i++) {
    const chunk = Buffer.alloc(10);

    const canContinue = writable.write(chunk);

    console.log(
      `Chunk ${i + 1}:`,
      `canContinue=${canContinue}`,
      `buffered=${writable.writableLength}`,
    );

    if (!canContinue) {
      console.log("Backpressure detected. Waiting for drain...");

      await once(writable, "drain");

      console.log("Drain received. Resuming producer.");
    }
  }

  writable.end();
  await once(writable, "finish");

  console.log("All data processed.");
}

produce().catch(console.error);
