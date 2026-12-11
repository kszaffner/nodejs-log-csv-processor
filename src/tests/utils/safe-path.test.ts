import { afterEach, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  mkdir,
  mkdtemp,
  realpath,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import {
  resolveInputFilePath,
  resolveOutputFilePath,
} from "../../utils/safe-path.js";

describe("safe-path", () => {
  let rootDirectory: string;
  let dataDirectory: string;
  let outsideFile: string;

  beforeEach(async () => {
    rootDirectory = await mkdtemp(path.join(os.tmpdir(), "csv-processor-"));

    dataDirectory = path.join(rootDirectory, "data");
    outsideFile = path.join(rootDirectory, "outside.txt");

    await mkdir(dataDirectory);
    await writeFile(outsideFile, "outside data");
  });

  afterEach(async () => {
    await rm(rootDirectory, {
      recursive: true,
      force: true,
    });
  });

  describe("resolveInputFilePath", () => {
    it("accepts an existing file inside the data directory", async () => {
      const inputFile = path.join(dataDirectory, "input.csv");

      await writeFile(inputFile, "id,name,status\n1,John,ACTIVE");

      const result = await resolveInputFilePath(dataDirectory, "input.csv");

      assert.equal(result, await realpath(inputFile));
    });

    it("rejects a file that does not exist", async () => {
      await assert.rejects(resolveInputFilePath(dataDirectory, "missing.csv"), {
        code: "ENOENT",
      });
    });

    it("rejects path traversal", async () => {
      await assert.rejects(
        resolveInputFilePath(dataDirectory, "../outside.txt"),
        /Access outside the data directory/,
      );
    });

    it("rejects a symlink pointing outside the data directory", async () => {
      const symlinkPath = path.join(dataDirectory, "external.csv");

      await symlink(outsideFile, symlinkPath);

      await assert.rejects(
        resolveInputFilePath(dataDirectory, "external.csv"),
        /Access outside the data directory/,
      );
    });

    it("rejects a directory instead of a file", async () => {
      await mkdir(path.join(dataDirectory, "nested"));

      await assert.rejects(
        resolveInputFilePath(dataDirectory, "nested"),
        /must point to a file/,
      );
    });
  });

  describe("resolveOutputFilePath", () => {
    it("accepts a new output file inside the data directory", async () => {
      const result = await resolveOutputFilePath(dataDirectory, "report.json");

      assert.equal(
        result,
        path.join(await realpath(dataDirectory), "report.json"),
      );
    });

    it("accepts an existing regular file inside the data directory", async () => {
      const outputFile = path.join(dataDirectory, "report.json");

      await writeFile(outputFile, "{}");

      const result = await resolveOutputFilePath(dataDirectory, "report.json");

      assert.equal(result, await realpath(outputFile));
    });

    it("rejects path traversal", async () => {
      await assert.rejects(
        resolveOutputFilePath(dataDirectory, "../outside.json"),
        /Access outside the data directory/,
      );
    });

    it("rejects a symlink pointing outside the data directory", async () => {
      const symlinkPath = path.join(dataDirectory, "report.json");

      await symlink(outsideFile, symlinkPath);

      await assert.rejects(
        resolveOutputFilePath(dataDirectory, "report.json"),
        /Access outside the data directory/,
      );
    });

    it("rejects a directory as an output file", async () => {
      await mkdir(path.join(dataDirectory, "reports"));

      await assert.rejects(
        resolveOutputFilePath(dataDirectory, "reports"),
        /must point to a file/,
      );
    });

    it("rejects an empty output path", async () => {
      await assert.rejects(
        resolveOutputFilePath(dataDirectory, " "),
        /cannot be empty/,
      );
    });
  });
});
