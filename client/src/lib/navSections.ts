import { GENERATED_PAGES } from "@shared/generatedPages";
import { TOOL_PAGES } from "@shared/toolPages";

/** Paths that belong to the "Developer tools" section. */
export const SECRET_PATHS = new Set(GENERATED_PAGES.filter((p) => p.kind === "secret").map((p) => p.path));

/** Paths that belong to the "Generators" section. */
export const PASSWORD_TOOL_PATHS = new Set([
  "/password-generators",
  ...GENERATED_PAGES.filter((p) => p.kind === "password" && p.lang === "en").map((p) => p.path),
  ...TOOL_PAGES.filter((t) => t.path !== "/password-strength-checker").map((t) => t.path),
]);
