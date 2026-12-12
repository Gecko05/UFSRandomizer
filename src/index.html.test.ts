import { expect, test } from "bun:test";

test("the browser tab is titled UFS Randomizer", async () => {
  const html = await Bun.file(new URL("./index.html", import.meta.url)).text();
  expect(html).toContain("<title>UFS Randomizer</title>");
});
