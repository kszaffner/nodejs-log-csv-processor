# Log & CSV Processor CLI

Stream-process a CSV file, normalize and validate each record, and write aggregate statistics as JSON.

## Requirements

- Node.js `>=22.21.0 <23`
- npm `>=10.9.4 <11`

## Run

```sh
npm install
npm run build
npm start -- input.csv report.json
```

Both CLI paths are relative to the repository's `data/` directory. For example, use `large-input.csv`, not `./data/large-input.csv`. The report is written to the same directory. Parent directories must already exist.

During development, run `npm run dev -- input.csv report.json`. Generate a sample with `npm run generate -- 100000`.

The CSV header must include `id`, `name`, and `status`. `id` and `name` are trimmed and required; `status` is trimmed, uppercased, and must be `ACTIVE` or `INACTIVE`. Invalid data rows are counted in the report rather than terminating processing. CSV syntax errors and filesystem errors terminate the pipeline and produce exit code 1. Invalid rows are a successful processing outcome and produce exit code 0; inspect `invalidRecords` in the report.

The pipeline uses `createReadStream`, `csv-parse`, a normalizing `Transform`, and a `Writable` reporter. `pipeline()` propagates stream errors and manages backpressure. Report writing happens after successful parsing. Memory peaks are sampled every 10 ms and can miss brief peaks.

Path containment uses `path.resolve()` / `path.relative()` checks and resolves existing paths with `realpath()` to reject traversal and symlinks that escape `data/`. The parent directory for a new report must already exist. These checks do not eliminate TOCTOU races, so this is not a complete filesystem security boundary; restrict filesystem permissions when processing untrusted inputs.
