// Usage: npm run dev -- --dev=1   (or: bun run dev --dev=1)
const arg = process.argv.slice(2).find((a) => a.startsWith("--dir="));
const day = arg?.split("=")[1];

if (!day) {
  console.error("Usage: npm run dev -- --dev=<day>");
  process.exit(1);
}

const file = `${import.meta.dir}/${day}/code.ts`;
if (!(await Bun.file(file).exists())) {
  console.error(`Not found: ${day}/code.ts`);
  process.exit(1);
}

const proc = Bun.spawn(["bun", "--watch", file], { stdio: ["inherit", "inherit", "inherit"] });
process.exit(await proc.exited);
