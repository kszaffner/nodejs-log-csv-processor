import { randomUUID } from "node:crypto";
import { open, rename, unlink } from "node:fs/promises";
import path from "node:path";

export async function writeFileAtomically(
  outputPath: string,
  content: string,
): Promise<void> {
  const directory = path.dirname(outputPath);
  const filename = path.basename(outputPath);

  const temporaryPath = path.join(
    directory,
    `.${filename}.${randomUUID()}.tmp`,
  );

  let temporaryFileCreated = false;

  try {
    const file = await open(temporaryPath, "wx", 0o600);
    temporaryFileCreated = true;

    try {
      await file.writeFile(content, "utf8");
    } finally {
      await file.close();
    }

    await rename(temporaryPath, outputPath);
    temporaryFileCreated = false;
  } catch (error) {
    if (temporaryFileCreated) {
      await unlink(temporaryPath).catch(() => undefined);
    }

    throw error;
  }
}
