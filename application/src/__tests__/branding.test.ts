// @vitest-environment node

import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

it.each(["img/logo.svg", "img/favicon.ico"])(
  "leaves /%s to the Hoverkraft theme",
  (asset) => {
    const localAsset = join(import.meta.dirname, "../../static", asset);
    expect(existsSync(localAsset)).toBe(false);
  },
);
