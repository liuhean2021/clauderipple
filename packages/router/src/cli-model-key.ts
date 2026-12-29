// Claude Code reads a model's window under its own name for it, not the id it was given: both
// `modelSettings` in settings.json and the bootstrap windows. Measured on 2.1.345 (ARCHITECTURE §4).

// In matching order: a minor version before its major.
const CLAUDE_NAMES = [
  "opus-5-5", "opus-4-8", "opus-4-7", "opus-4-6", "opus-4-5", "opus-4-1", "opus-5",
  "sonnet-5-5", "sonnet-4-6", "sonnet-4-5", "sonnet-5",
  "haiku-5-5", "haiku-4-5", "haiku-5",
  "fable-5-2", "fable-5-1", "fable-5", "mythos-5",
  "3-7-sonnet", "3-5-sonnet", "3-5-haiku",
].map((name) => `claude-${name}`);

// An id that ends in a minor version (a date or `-v1` may follow) names exactly that version.
const ENDS_IN_MINOR = /(claude-(?:opus|sonnet|haiku|fable|mythos)-\d)[-.](\d{1,2})(?:-\d{8}|-v\d+)?$/;

export function cliModelKey(id: string): string {
  const plain = id.toLowerCase().replace(/\[1m\]$/, "");
  const dashed = plain.replace(/(\d)\.(\d)/g, "$1-$2");
  const tail = ENDS_IN_MINOR.exec(plain);
  if (tail && tail[2] !== "0" && !CLAUDE_NAMES.includes(`${tail[1]}-${tail[2]}`)) return plain;
  // A major version does not match a longer number: `claude-opus-55` is not Opus 5.
  const name = CLAUDE_NAMES.find((known) => (/-\d-\d$/.test(known) ? dashed.includes(known) : new RegExp(`${known}(?!\\d)`).test(dashed)));
  return name ?? plain;
}

/** Whether a key is Claude Code's name for one of Anthropic's own models. */
export function isClaudeName(key: string): boolean {
  return CLAUDE_NAMES.includes(key);
}
