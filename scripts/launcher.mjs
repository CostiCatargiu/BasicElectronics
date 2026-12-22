// Helpers for the Windows launch scripts (install.bat, start.bat, start-dev.bat), written in Node instead of
// PowerShell: security software often blocks batch files that start hidden PowerShell windows or download programs.
//
//   node scripts/launcher.mjs needs-install   exit code 1 when the packages must be installed (again)
//   node scripts/launcher.mjs needs-build     exit code 1 when the site changed since the last build
//   node scripts/launcher.mjs open 3100       waits until the site answers, then opens it in the browser
//                                              (NO_BROWSER=1 only waits)
//   node scripts/launcher.mjs addresses 3100  prints the addresses other PCs on the network can use
import { spawn } from "node:child_process";
import { existsSync, readdirSync, statSync } from "node:fs";
import { networkInterfaces } from "node:os";
import path from "node:path";

const [cmd, arg] = process.argv.slice(2);
const mtime = (p) => (existsSync(p) ? statSync(p).mtimeMs : 0);

/** The newest modification time of the files under a folder. */
function newest(dir, skip = []) {
  if (!existsSync(dir)) return 0;
  let m = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (skip.includes(p)) continue;
    m = Math.max(m, e.isDirectory() ? newest(p, skip) : statSync(p).mtimeMs);
  }
  return m;
}

switch (cmd) {
  case "needs-install": {
    // npm rewrites node_modules/.package-lock.json at the end of every install.
    const done = mtime(path.join("node_modules", ".package-lock.json"));
    process.exit(!done || mtime("package-lock.json") > done + 5000 ? 1 : 0);
    break;
  }
  case "needs-build": {
    const built = mtime(path.join(".next", "BUILD_ID"));
    if (!built) process.exit(1);
    // public/standalone is written by the build itself, from src.
    const sources = Math.max(
      newest("src"),
      newest("public", [path.join("public", "standalone")]),
      ...["next.config.ts", "package.json", "package-lock.json", "tsconfig.json", ".env.local"].map(mtime),
    );
    process.exit(sources > built ? 1 : 0);
    break;
  }
  case "open": {
    const url = `http://localhost:${arg ?? 3100}`;
    const until = Date.now() + 120_000;
    for (;;) {
      try {
        await fetch(url, { signal: AbortSignal.timeout(2000) });
        break;
      } catch {
        if (Date.now() > until) process.exit(1);
        await new Promise((r) => setTimeout(r, 500));
      }
    }
    if (!process.env.NO_BROWSER) spawn("cmd.exe", ["/d", "/s", "/c", `start "" "${url}"`], { windowsVerbatimArguments: true, detached: true, stdio: "ignore" }).unref();
    break;
  }
  case "addresses": {
    for (const list of Object.values(networkInterfaces()))
      for (const a of list ?? []) if (a.family === "IPv4" && !a.internal) console.log(`  From another PC on the same network: http://${a.address}:${arg ?? 3100}`);
    break;
  }
  default:
    console.error("usage: node scripts/launcher.mjs needs-install | needs-build | open <port> | addresses <port>");
    process.exit(2);
}
