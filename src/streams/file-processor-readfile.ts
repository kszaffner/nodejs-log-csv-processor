import { readFile } from "node:fs/promises";
import { parse } from "csv-parse/sync";

type CsvRecord = {
  id: string;
  name: string;
  status: "ACTIVE" | "INACTIVE";
};

const filePath = "./data/large-input.csv";

function logMemoryUsage(label: string) {
  const memory = process.memoryUsage();

  console.log(label, {
    rss: `${(memory.rss / 1024 / 1024).toFixed(2)} MB`,
    heapUsed: `${(memory.heapUsed / 1024 / 1024).toFixed(2)} MB`,
    external: `${(memory.external / 1024 / 1024).toFixed(2)} MB`,
  });
}

const stats = {
  totalRecords: 0,
  activeRecords: 0,
  inactiveRecords: 0,
};

console.log("Before processing");
logMemoryUsage("Memory");

console.time("CSV processing");

const content = await readFile(filePath, "utf8");

const records = parse<CsvRecord>(content, {
  columns: true,
  skip_empty_lines: true,
});

for (const record of records) {
  stats.totalRecords++;

  if (record.status === "ACTIVE") {
    stats.activeRecords++;
  }

  if (record.status === "INACTIVE") {
    stats.inactiveRecords++;
  }
}

console.timeEnd("CSV processing");

logMemoryUsage("After processing");

console.log("Processing completed");
console.log(stats);
