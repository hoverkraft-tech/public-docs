// @vitest-environment node

import { load } from "cheerio";
import PrettyError from "pretty-error";
import { expect, it } from "vitest";

it("selects the links and images Docusaurus rewrites in blog feeds", () => {
  const $ = load(
    '<div id="post"><a href="docs">Docs</a><img src="logo.svg"></div>',
  );
  const elements = $("div#post a, div#post img").toArray();
  expect(elements.map((element) => element.tagName)).toEqual(["a", "img"]);
});

it("preserves the original error when formatting webpack build failures", () => {
  const error = new Error("Missing page template");
  expect(new PrettyError().render(error)).toContain(error.message);
});
