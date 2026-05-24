type MermaidTheme = "default" | "dark";

export function isDarkMode(theme: string): boolean {
  if (theme === "dark") return true;
  if (theme === "light") return false;
  return document.documentElement.classList.contains("dark");
}

export function createMermaidRenderOptions(theme: string) {
  const resolvedTheme: MermaidTheme = isDarkMode(theme) ? "dark" : "default";
  return {
    startOnLoad: false,
    theme: resolvedTheme,
    securityLevel: "strict" as const,
  };
}
