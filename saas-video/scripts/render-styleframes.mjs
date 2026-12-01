// Renders every styleframe to out/styleframes/ as PNG: `npm run styleframes`.
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// [composition id in src/styleframes/Styleframes.tsx, output file name]
const STYLEFRAMES = [
  ["Styleframe02", "shot02"],
  ["Styleframe03", "shot03"],
  ["Styleframe06", "shot06"],
  ["Styleframe07Baseline", "shot07-baseline"],
  ["Styleframe07", "shot07"],
  ["Styleframe08", "shot08"],
  ["Styleframe11", "shot11"],
  ["Styleframe14", "shot14"],
];

const root = fileURLToPath(new URL("..", import.meta.url));
const cli = fileURLToPath(
  new URL("../node_modules/@remotion/cli/remotion-cli.js", import.meta.url),
);

for (const [id, name] of STYLEFRAMES) {
  const { status } = spawnSync(
    process.execPath,
    [cli, "still", id, `out/styleframes/${name}.png`, "--image-format=png"],
    { cwd: root, stdio: "inherit" },
  );
  if (status !== 0) {
    process.exit(status ?? 1);
  }
}
