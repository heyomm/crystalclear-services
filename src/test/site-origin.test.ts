import { describe, expect, it } from "vitest";

import { resolvePublicOrigin } from "@/lib/site-origin";

describe("public site origin", () => {
  it("uses secure production hosts but excludes local and preview hosts", () => {
    expect(resolvePublicOrigin(new URL("https://crystalclear.example"))).toBe(
      "https://crystalclear.example",
    );
    expect(
      resolvePublicOrigin(
        new URL("https://id-preview--project-id.lovable.app"),
      ),
    ).toBeNull();
    expect(resolvePublicOrigin(new URL("http://localhost:8080"))).toBeNull();
  });
});