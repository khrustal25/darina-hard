import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const pub = path.join(root, "public");

function exists(webPath) {
  return fs.existsSync(path.join(pub, webPath.replace(/^\//, "")));
}

function extract(file, re) {
  const text = fs.readFileSync(path.join(root, file), "utf8");
  return [...text.matchAll(re)].map((m) => m[1]);
}

function walk(dir, out = []) {
  const abs = path.join(pub, dir);
  if (!fs.existsSync(abs)) return out;
  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
    const full = path.join(abs, entry.name);
    if (entry.isDirectory()) walk(path.join(dir, entry.name), out);
    else if (entry.name !== ".gitkeep") {
      out.push("/" + path.join(dir, entry.name).replaceAll("\\", "/"));
    }
  }
  return out;
}

const casesSrc = extract("src/data/cases.ts", /src:\s*"([^"]+)"/g);
const portfolioSrc = extract("src/data/portfolio.ts", /src:\s*"([^"]+)"/g);
const videoSrc = extract("src/data/videos.ts", /(?:thumbnail|videoUrl):\s*"([^"]+)"/g);
const aiSrc = [
  ...extract("src/data/ai.ts", /src:\s*"([^"]+)"/g),
  ...extract("src/data/ai.ts", /(?:thumbnail|videoUrl):\s*"([^"]+)"/g),
];

const caseFiles = walk("images/cases");
const portfolioFiles = walk("images/portfolio");
const videoFiles = walk("videos");

const missing = {
  cases: casesSrc.filter((s) => !exists(s)),
  portfolio: portfolioSrc.filter((s) => !exists(s)),
  videos: videoSrc.filter((s) => !exists(s)),
  ai: aiSrc.filter((s) => !exists(s)),
};

const referenced = new Set([...casesSrc, ...portfolioSrc, ...videoSrc, ...aiSrc]);
const orphans = {
  cases: caseFiles.filter((f) => !referenced.has(f)),
  portfolio: portfolioFiles.filter((f) => !referenced.has(f)),
  videos: videoFiles.filter((f) => !referenced.has(f)),
};

const portfolioIds = extract("src/data/portfolio.ts", /id:\s*"([^"]+)"/g);
const caseIds = extract("src/data/cases.ts", /id:\s*"([^"]+)"/g);
const videoIds = extract("src/data/videos.ts", /id:\s*"([^"]+)"/g);

console.log(
  JSON.stringify(
    {
      counts: {
        caseEntries: caseIds.length,
        portfolioEntries: portfolioIds.length,
        videoEntries: videoIds.length,
        caseFiles: caseFiles.length,
        portfolioFiles: portfolioFiles.length,
        videoFiles: videoFiles.length,
      },
      missing,
      orphans,
      ok:
        Object.values(missing).every((arr) => arr.length === 0) &&
        orphans.cases.length === 0 &&
        orphans.portfolio.length === 0,
    },
    null,
    2,
  ),
);
