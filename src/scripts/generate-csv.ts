import { createWriteStream } from "node:fs";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

const recordsCount = Number(process.argv[2] ?? 100_000);

async function* generateRecords() {
  yield "id,name,status\n";

  for (let i = 1; i <= recordsCount; i++) {
    const status = i % 3 === 0 ? "INACTIVE" : "ACTIVE";

    yield `${i},USER_${i},${status}\n`;
  }
}

const readable = Readable.from(generateRecords());

const writable = createWriteStream("./data/large-input.csv");

console.time("CSV generation");

await pipeline(readable, writable);

console.timeEnd("CSV generation");

console.log(`Generated ${recordsCount} records`);
