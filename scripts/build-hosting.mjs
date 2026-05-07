import { cpSync, rmSync, existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(process.cwd());
const hostingDir = resolve(root, "hosting-build");
const marketingDir = resolve(root, "tailorconnect-website");
const distDir = resolve(root, "dist");
const appTargetDir = resolve(hostingDir, "app");

if (!existsSync(marketingDir)) {
  console.error(`Missing ${marketingDir}`);
  process.exit(1);
}
if (!existsSync(distDir)) {
  console.error(
    `Missing ${distDir} — run "npm run build:web" first to generate the Expo web build.`
  );
  process.exit(1);
}

rmSync(hostingDir, { recursive: true, force: true });
mkdirSync(hostingDir, { recursive: true });

cpSync(marketingDir, hostingDir, { recursive: true });
cpSync(distDir, appTargetDir, { recursive: true });

console.log(`Built ${hostingDir} (marketing at /, app at /app)`);
