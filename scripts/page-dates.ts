/**
 * Keeps shared/pageDates.json honest: each page's sitemap <lastmod> is the
 * date its content last changed, not the date of the last deploy.
 *
 * How it decides a page "changed": it hashes the page's content inputs (the
 * page's own source file with styling stripped, plus the data entry that holds
 * its copy). If the hash still matches the stored one, the stored date stays.
 * If it differs, the new date comes from git (the commit that introduced the
 * current content) when git history is available, otherwise today (UTC).
 *
 *   tsx scripts/page-dates.ts            update changed pages (runs in `npm run build`)
 *   tsx scripts/page-dates.ts --from-git recompute every page from git history
 *   tsx scripts/page-dates.ts --check    exit 1 if any stored date is stale
 *
 * The Docker build has no .git, so a change you forget to commit the updated
 * pageDates.json for gets the build date. Run `npm run dates` (or any local
 * build) before pushing content edits and commit the JSON.
 *
 * Blog posts are not tracked here: they use their own dateModified field.
 */
import { createHash } from "crypto";
import { execFileSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = path.join(root, "shared/pageDates.json");

type DataInput = { module: string; exportName: string; path: string };
type PageInputs = { files: string[]; data?: DataInput };
type Manifest = Record<string, { lastmod: string; hash: string }>;

const page = (file: string, ...extra: string[]): PageInputs => ({
  files: [`client/src/pages/${file}`, ...extra],
});
const tool = (file: string, toolPath: string): PageInputs => ({
  files: [`client/src/pages/${file}`],
  data: { module: "shared/toolPages.ts", exportName: "TOOL_PAGES", path: toolPath },
});

/** What each page's content is made of. Layout components are left out on purpose. */
async function pageInputs(): Promise<Record<string, PageInputs>> {
  const { GENERATED_PAGES } = await import("../shared/generatedPages.ts");
  const inputs: Record<string, PageInputs> = {
    "/": page("home.tsx", "shared/homeMeta.ts", "shared/faq.ts"),
    "/how-it-works": page("how-it-works.tsx"),
    "/password-tips": page("password-tips.tsx"),
    "/blog": page("blog/index.tsx"),
    "/best-free-password-managers": page("best-free-password-managers.tsx", "shared/author.ts"),
    "/embed-password-generator": page("embed-password-generator.tsx"),
    "/about": page("about.tsx", "shared/author.ts"),
    "/privacy": page("privacy.tsx"),
    "/terms": page("terms.tsx"),
    "/passphrase-generator": tool("passphrase-generator.tsx", "/passphrase-generator"),
    "/wifi-password-generator": tool("wifi-password-generator.tsx", "/wifi-password-generator"),
    "/pin-generator": tool("pin-generator.tsx", "/pin-generator"),
    "/password-strength-checker": tool("password-strength-checker.tsx", "/password-strength-checker"),
  };
  for (const generated of GENERATED_PAGES) {
    inputs[generated.path] = {
      files: [],
      data: { module: "shared/generatedPages.ts", exportName: "GENERATED_PAGES", path: generated.path },
    };
  }
  return inputs;
}

/** Drop styling and whitespace so a CSS tweak doesn't count as a content change. */
function normalizeSource(source: string): string {
  return source
    .replace(/className=(?:"[^"]*"|'[^']*'|\{`[^`]*`\}|\{"[^"]*"\})/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

type Reader = {
  readFile(file: string): string | null;
  loadModule(file: string): Promise<Record<string, unknown> | null>;
};

const workingTree: Reader = {
  readFile(file) {
    const full = path.join(root, file);
    return fs.existsSync(full) ? fs.readFileSync(full, "utf8") : null;
  },
  async loadModule(file) {
    return import(pathToFileURL(path.join(root, file)).href);
  },
};

function git(args: string[]): string {
  return execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
}

function gitAvailable(): boolean {
  try {
    return git(["rev-parse", "--is-inside-work-tree"]).trim() === "true" &&
      git(["rev-parse", "--is-shallow-repository"]).trim() === "false";
  } catch {
    return false;
  }
}

const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "page-dates-"));

function readerAt(commit: string): Reader {
  return {
    readFile(file) {
      try {
        return git(["show", `${commit}:${file}`]);
      } catch {
        return null;
      }
    },
    async loadModule(file) {
      const source = this.readFile(file);
      if (source === null) return null;
      const dir = path.join(tmpRoot, commit);
      const target = path.join(dir, file);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, source);
      try {
        return await import(pathToFileURL(target).href);
      } catch {
        return null;
      }
    },
  };
}

async function hashPage(inputs: PageInputs, reader: Reader): Promise<string | null> {
  const hash = createHash("sha256");
  for (const file of inputs.files) {
    const source = reader.readFile(file);
    hash.update(`${file}\0${source === null ? "<missing>" : normalizeSource(source)}\0`);
  }
  if (inputs.data) {
    const mod = await reader.loadModule(inputs.data.module);
    const list = mod?.[inputs.data.exportName];
    const entry = Array.isArray(list)
      ? list.find((item: { path?: string }) => item?.path === inputs.data!.path)
      : undefined;
    if (!entry) return null; // the page didn't exist at this point
    hash.update(JSON.stringify(entry));
  }
  return hash.digest("hex").slice(0, 16);
}

const today = () => new Date().toISOString().slice(0, 10);

/** Date of the commit that introduced the page's current content, or today if it's uncommitted. */
async function dateFromGit(inputs: PageInputs, currentHash: string): Promise<string> {
  const files = [...inputs.files, ...(inputs.data ? [inputs.data.module] : [])];
  const headHash = await hashPage(inputs, readerAt("HEAD"));
  if (headHash !== currentHash) return today();

  const log = git(["log", "--format=%H %cd", "--date=format-local:%Y-%m-%d", "HEAD", "--", ...files])
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [commit, date] = line.split(" ");
      return { commit, date };
    });

  let introduced = log[0]?.date ?? today();
  for (const { commit, date } of log) {
    if ((await hashPage(inputs, readerAt(commit))) !== currentHash) break;
    introduced = date;
  }
  return introduced;
}

async function main() {
  process.env.TZ = "UTC";
  const mode = process.argv.includes("--from-git") ? "from-git" : process.argv.includes("--check") ? "check" : "update";
  const manifest: Manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : {};
  const inputs = await pageInputs();
  const useGit = gitAvailable();
  if (mode === "from-git" && !useGit) throw new Error("--from-git needs a full (non-shallow) git checkout");

  const next: Manifest = {};
  const changed: string[] = [];
  for (const [pagePath, pageInput] of Object.entries(inputs)) {
    const hash = await hashPage(pageInput, workingTree);
    if (!hash) throw new Error(`Could not read the content of ${pagePath}`);
    const stored = manifest[pagePath];
    if (mode !== "from-git" && stored?.hash === hash) {
      next[pagePath] = stored;
      continue;
    }
    const lastmod = useGit ? await dateFromGit(pageInput, hash) : today();
    next[pagePath] = { lastmod, hash };
    if (stored?.lastmod !== lastmod || stored?.hash !== hash) changed.push(`${pagePath} -> ${lastmod}`);
  }

  fs.rmSync(tmpRoot, { recursive: true, force: true });

  if (mode === "check") {
    if (changed.length) {
      console.error(`pageDates.json is stale for:\n  ${changed.join("\n  ")}\nRun \`npm run dates\` and commit shared/pageDates.json.`);
      process.exit(1);
    }
    console.log("pageDates.json is up to date");
    return;
  }

  const sorted = Object.fromEntries(Object.entries(next).sort(([a], [b]) => a.localeCompare(b)));
  const output = `${JSON.stringify(sorted, null, 2)}\n`;
  if (!fs.existsSync(manifestPath) || fs.readFileSync(manifestPath, "utf8") !== output) {
    fs.writeFileSync(manifestPath, output);
  }
  if (changed.length) {
    console.log(`Updated lastmod for ${changed.length} page(s):\n  ${changed.join("\n  ")}`);
    if (!useGit) console.log("No git history here, so changed pages got today's date. Commit shared/pageDates.json from a local checkout to keep dates stable.");
  } else {
    console.log("Page dates unchanged");
  }
}

main().catch((error) => {
  fs.rmSync(tmpRoot, { recursive: true, force: true });
  console.error(error);
  process.exit(1);
});
