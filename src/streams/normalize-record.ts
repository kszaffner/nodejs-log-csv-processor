import { Transform } from "node:stream";

export type CsvRecord = {
  id: string;
  name: string;
  status: string;
};

export type NormalizedRecordResult =
  | {
      valid: true;
      record: CsvRecord;
    }
  | {
      valid: false;
      record: CsvRecord;
      errors: string[];
    };

export function createRecordNormalizer() {
  return new Transform({
    objectMode: true,

    transform(record: CsvRecord, _encoding, callback) {
      try {
        const normalizedRecord: CsvRecord = {
          id: typeof record.id === "string" ? record.id.trim() : "",
          name: typeof record.name === "string" ? record.name.trim() : "",
          status:
            typeof record.status === "string"
              ? record.status.trim().toUpperCase()
              : "",
        };

        const errors: string[] = [];

        if (!normalizedRecord.id) {
          errors.push("Missing id");
        }

        if (!normalizedRecord.name) {
          errors.push("Missing name");
        }

        if (
          normalizedRecord.status !== "ACTIVE" &&
          normalizedRecord.status !== "INACTIVE"
        ) {
          errors.push("Invalid status");
        }

        const result: NormalizedRecordResult =
          errors.length > 0
            ? {
                valid: false,
                record: normalizedRecord,
                errors,
              }
            : {
                valid: true,
                record: normalizedRecord,
              };

        callback(null, result);
      } catch (error) {
        callback(error as Error);
      }
    },
  });
}
