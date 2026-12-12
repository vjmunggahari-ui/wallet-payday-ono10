import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "You didn't spend me, you speedran me: rent, a $41 Steam sale, a wedding envelope, and a $6.20 coffee you called self-care. I'm a receipt holder now.";

if (
  line.length < 1 ||
  line.length > 200 ||
  line.includes("\n") ||
  line.includes("\r") ||
  line.trim().length === 0
) {
  // Gate: exactly one honest line, never blank and never over the limit.
  throw new Error("Entry gate failed: expected one non-empty line of 1-200 characters.");
}

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}

writeFileSync("/output/entry.txt", line, "utf8");
