// Longest palindromic substring length per input line.
// Reads the single file /input/<id>.in and writes /output/<id>.out.
// Manacher's algorithm: O(n) time per line, case-sensitive, every
// printable ASCII character (including spaces) counts as written.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

function longestPalindrome(buf: Buffer, start: number, end: number): number {
  const n: number = end - start;
  if (n <= 1) return n;
  let best = 1;

  // Odd-length palindromes: d1[i] = radius count centered at i,
  // palindrome length = 2 * d1[i] - 1.
  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k: number = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    d1[i] = k;
    const len = 2 * k - 1;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }
  if (best === n) return best;

  // Even-length palindromes: d2[i] = radius count centered between
  // i - 1 and i, palindrome length = 2 * d2[i].
  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k: number = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    d2[i] = k;
    const len = 2 * k;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }
  return best;
}

function main(): void {
  const inputDir = "/input";
  const outputDir = "/output";
  const files: string[] = readdirSync(inputDir).filter((f: string) =>
    f.endsWith(".in"),
  );
  if (files.length === 0) return;
  const name: string = files[0];
  const id: string = name.slice(0, -".in".length);
  const data: Buffer = readFileSync(join(inputDir, name));

  const answers: string[] = [];
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 0x0a) {
      // LF terminates a line; an empty line answers 0. Nothing after
      // the final LF is a line, so no trailing piece is emitted.
      answers.push(String(longestPalindrome(data, lineStart, i)));
      lineStart = i + 1;
    }
  }
  // Spec guarantees every line ends in LF; if a final unterminated
  // piece ever appears, treat it as one last line rather than drop it.
  if (lineStart < data.length) {
    answers.push(String(longestPalindrome(data, lineStart, data.length)));
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(
    join(outputDir, `${id}.out`),
    answers.length === 0 ? "" : answers.join("\n") + "\n",
  );
}

main();
