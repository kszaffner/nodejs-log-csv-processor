import { lstat, realpath, stat } from "node:fs/promises";
import path from "node:path";

function assertInsideDirectory(
  baseDirectory: string,
  targetPath: string,
): void {
  const relativePath = path.relative(baseDirectory, targetPath);

  const isOutsideDirectory =
    relativePath === ".." ||
    relativePath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativePath);

  if (isOutsideDirectory) {
    throw new Error("Access outside the data directory is forbidden.");
  }
}

function isNodeError(error: unknown): error is NodeJS.ErrnoException {
  return (
    error instanceof Error && "code" in error && typeof error.code === "string"
  );
}

async function resolveBaseDirectory(baseDirectory: string): Promise<string> {
  const resolvedBase = await realpath(baseDirectory);
  const baseStats = await stat(resolvedBase);

  if (!baseStats.isDirectory()) {
    throw new Error("Base path must be a directory.");
  }

  return resolvedBase;
}

export async function resolveInputFilePath(
  baseDirectory: string,
  userInput: string,
): Promise<string> {
  if (!userInput.trim()) {
    throw new Error("Input path cannot be empty.");
  }

  const resolvedBase = await resolveBaseDirectory(baseDirectory);

  const candidatePath = path.resolve(resolvedBase, userInput);

  assertInsideDirectory(resolvedBase, candidatePath);

  const realInputPath = await realpath(candidatePath);

  assertInsideDirectory(resolvedBase, realInputPath);

  const inputStats = await stat(realInputPath);

  if (!inputStats.isFile()) {
    throw new Error("Input path must point to a file.");
  }

  return realInputPath;
}

export async function resolveOutputFilePath(
  baseDirectory: string,
  userInput: string,
): Promise<string> {
  if (!userInput.trim()) {
    throw new Error("Output path cannot be empty.");
  }

  const resolvedBase = await resolveBaseDirectory(baseDirectory);

  const candidatePath = path.resolve(resolvedBase, userInput);

  assertInsideDirectory(resolvedBase, candidatePath);

  // The parent directory must already exist.
  const realParentDirectory = await realpath(path.dirname(candidatePath));

  assertInsideDirectory(resolvedBase, realParentDirectory);

  const outputPath = path.join(
    realParentDirectory,
    path.basename(candidatePath),
  );

  // lstat checks the directory entry itself, including symlinks.
  try {
    await lstat(outputPath);
  } catch (error) {
    if (isNodeError(error) && error.code === "ENOENT") {
      // New output file is allowed.
      return outputPath;
    }

    throw error;
  }

  // Existing targets must resolve inside the base directory.
  const realOutputPath = await realpath(outputPath);

  assertInsideDirectory(resolvedBase, realOutputPath);

  const outputStats = await stat(realOutputPath);

  if (!outputStats.isFile()) {
    throw new Error("Output path must point to a file.");
  }

  return realOutputPath;
}
