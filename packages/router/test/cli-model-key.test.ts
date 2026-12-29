import { test } from "node:test";
import assert from "node:assert/strict";
import { cliModelKey } from "../src/cli-model-key.ts";

// Every pair was observed on Claude Code 2.1.345: a distinct window was cached under each candidate name and `/context` showed which one the id read.
const measured: [string, string][] = [
  ["cursor/claude-sonnet-5-6@1m", "claude-sonnet-5"],
  ["cursor/claude-opus-5-6@1m", "claude-opus-5"],
  ["cursor/claude-opus-5-5@1m", "claude-opus-5-5"],
  ["cursor/claude-opus-4-8@1m", "claude-opus-4-8"],
  ["cursor/claude-fable-5-3@1m", "claude-fable-5"],
  ["x/claude-opus-5-55@1m", "claude-opus-5-5"],
  ["CURSOR/Claude-Opus-5", "claude-opus-5"],
  ["cursor/claude-opus-5[1M]", "claude-opus-5"],
  ["claude-opus-5-5-20251101", "claude-opus-5-5"],
  ["us.anthropic.claude-opus-4-6-v1", "claude-opus-4-6"],
  ["cursor/claude-opus-5.5", "claude-opus-5-5"],
  ["cursor/claude-3.5-sonnet", "claude-3-5-sonnet"],
  ["x/claude-opus-5-0", "claude-opus-5"],
  ["x/claude-opus-5-6-thinking", "claude-opus-5"],
  ["x/claude-opus-5.6-thinking", "claude-opus-5"],
  ["x/claude-opus-5-20250101", "claude-opus-5"],
  ["x/claude-opus-4-8-9", "claude-opus-4-8"],
  ["x/claude-haiku-5-5x", "claude-haiku-5-5"],
  // An unreleased minor version with nothing after it keeps its own name.
  ["x/claude-opus-5-6", "x/claude-opus-5-6"],
  ["claude-opus-5-6", "claude-opus-5-6"],
  ["x/claude-opus-5-6[1m]", "x/claude-opus-5-6"],
  ["x/claude-opus-5-6-v1", "x/claude-opus-5-6-v1"],
  ["x/claude-fable-5-3", "x/claude-fable-5-3"],
  ["x/claude-sonnet-5-10", "x/claude-sonnet-5-10"],
  ["x/claude-opus-4-9@1m", "x/claude-opus-4-9@1m"],
  ["cursor/claude-opus-55", "cursor/claude-opus-55"],
  ["cursor/opus-5-6", "cursor/opus-5-6"],
  ["x/claude_opus_5", "x/claude_opus_5"],
  // Everything else is looked up lowercased, without the `[1m]` marker.
  ["zcode/GLM-5.3", "zcode/glm-5.3"],
  ["deepseek/deepseek-flash[1M]", "deepseek/deepseek-flash"],
  ["codex/gpt-6-luna@high", "codex/gpt-6-luna@high"],
];

test("a model id is looked up under the name Claude Code gives it", () => {
  for (const [id, key] of measured) assert.equal(cliModelKey(id), key, id);
});
