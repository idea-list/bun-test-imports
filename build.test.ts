import { expect, test } from "bun:test";

test("Should build project using Bun", async () => {
  const buildOutput = await Bun.build({
    entrypoints: [`${import.meta.dir}/index.ts`],
  });
  expect(buildOutput.outputs.length).toBe(1);
});
