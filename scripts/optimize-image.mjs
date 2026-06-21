import { mkdir, readFile } from "fs/promises";
import path from "path";
import sharp from "sharp";

const PRESETS = {
  hero: { width: 1920, height: 800, quality: 82, fit: "cover" },
  "about-banner": { width: 1920, height: 512, quality: 82, fit: "cover" },
  "about-founder": { width: 720, height: 900, quality: 85, fit: "cover" },
  menu: { width: 800, height: 800, quality: 80, fit: "cover" },
};

const FIT_MODES = new Set(["cover", "contain", "inside", "outside", "fill"]);

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith("--")) {
      fail(`unexpected argument: ${token}`);
    }
    const flag = token.slice(2);
    const value = argv[i + 1];
    if (value === undefined || value.startsWith("--")) {
      fail(`--${flag} requires a value`);
    }
    args[flag] = value;
    i += 1;
  }
  return args;
}

function parsePositiveInt(value, flagName) {
  const n = Number(value);
  if (!Number.isInteger(n) || n <= 0) {
    fail(`--${flagName} must be a positive integer`);
  }
  return n;
}

function resolveOptions(args) {
  const knownFlags = new Set(["url", "out", "preset", "width", "height", "quality", "fit"]);
  for (const flag of Object.keys(args)) {
    if (!knownFlags.has(flag)) {
      fail(`unknown flag: --${flag}`);
    }
  }

  if (!args.url) fail("--url is required");
  if (!args.out) fail("--out is required");

  if (args.out.startsWith("/") || args.out.split(/[/\\]/).includes("..")) {
    fail('--out must be a relative path inside public/ with no ".."');
  }

  let preset;
  if (args.preset !== undefined) {
    preset = PRESETS[args.preset];
    if (!preset) {
      fail(`--preset must be one of ${Object.keys(PRESETS).join(", ")}`);
    }
  }

  const hasExplicitDims = args.width !== undefined && args.height !== undefined;
  if (!preset && !hasExplicitDims) {
    fail("pass --preset <name> or both --width and --height");
  }

  const width = args.width !== undefined ? parsePositiveInt(args.width, "width") : preset.width;
  const height = args.height !== undefined ? parsePositiveInt(args.height, "height") : preset.height;

  let quality = preset ? preset.quality : 80;
  if (args.quality !== undefined) {
    quality = parsePositiveInt(args.quality, "quality");
    if (quality > 100) fail("--quality must be between 1 and 100");
  }

  let fit = preset ? preset.fit : "cover";
  if (args.fit !== undefined) {
    if (!FIT_MODES.has(args.fit)) {
      fail(`--fit must be one of ${[...FIT_MODES].join(", ")}`);
    }
    fit = args.fit;
  }

  return { url: args.url, out: args.out, width, height, quality, fit };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const { url, out, width, height, quality, fit } = resolveOptions(args);

  const outRelative = out.endsWith(".webp") ? out : `${out.replace(/\.[^./\\]+$/, "")}.webp`;
  const absoluteOutPath = path.join(process.cwd(), "public", outRelative);

  let buffer;
  if (/^https?:\/\//i.test(url)) {
    let response;
    try {
      response = await fetch(url);
    } catch (err) {
      fail(`failed to fetch ${url}: ${err.message}`);
    }
    if (!response.ok) {
      fail(`failed to fetch ${url}: HTTP ${response.status}`);
    }
    buffer = Buffer.from(await response.arrayBuffer());
  } else {
    try {
      buffer = await readFile(path.resolve(process.cwd(), url));
    } catch (err) {
      fail(`failed to read ${url}: ${err.message}`);
    }
  }

  await mkdir(path.dirname(absoluteOutPath), { recursive: true });

  try {
    const result = await sharp(buffer)
      .resize({ width, height, fit, withoutEnlargement: true })
      .webp({ quality, effort: 4 })
      .toFile(absoluteOutPath);
    console.log(`wrote ${absoluteOutPath} (${result.width}x${result.height})`);
  } catch (err) {
    fail(`failed to process image: ${err.message}`);
  }
}

main();
