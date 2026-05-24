import { describe, expect, it } from "vitest";
import { createMermaidRenderOptions, isDarkMode } from "./markdown-mermaid-config";

describe("mermaid render options", () => {
  it("keeps Mermaid rendering in strict security mode", () => {
    expect(createMermaidRenderOptions("light")).toMatchObject({
      startOnLoad: false,
      theme: "default",
      securityLevel: "strict",
    });
  });

  it("uses the document class for system theme detection", () => {
    document.documentElement.classList.add("dark");
    expect(isDarkMode("system")).toBe(true);

    document.documentElement.classList.remove("dark");
    expect(isDarkMode("system")).toBe(false);
  });
});
