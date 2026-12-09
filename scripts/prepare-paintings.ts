import fs from "fs";
import path from "path";
import { writePaintingVersions } from "../src/lib/pictures.ts";

const site = JSON.parse(fs.readFileSync("content/site.json", "utf8")) as { works: { img: string }[] };
const files = [...new Set(site.works.map((work) => work.img))];

for (const src of files) {
  const file = path.join("originals", path.basename(src));
  process.stdout.write(`${src} `);
  await writePaintingVersions(file);
  const name = path.basename(file).replace(/\.\w+$/, ".jpg");
  const thumb = fs.statSync(path.join("public/img/sm", name)).size;
  const mid = fs.statSync(path.join("public/img/mid", name)).size;
  const full = fs.statSync(path.join("public/img/full", name)).size;
  const original = fs.statSync(file).size;
  console.log(`orig ${original} thumb ${thumb} mid ${mid} full ${full}`);
}
