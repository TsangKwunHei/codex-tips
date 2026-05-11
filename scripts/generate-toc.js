#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const readmePath = path.join(__dirname, "..", "README.md");
const start = "<!-- TOC -->";
const end = "<!-- /TOC -->";

function slug(title) {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

const content = fs.readFileSync(readmePath, "utf8");
const tips = [];

for (const line of content.split("\n")) {
  const match = line.match(/^## (Tip \d+: .+)$/);
  if (match) {
    tips.push({ title: match[1], anchor: slug(match[1]) });
  }
}

let toc = "## Table of Contents\n\n";
for (const tip of tips) {
  toc += `- [${tip.title}](#${tip.anchor})\n`;
}

const startIndex = content.indexOf(start);
const endIndex = content.indexOf(end);

if (startIndex === -1 || endIndex === -1) {
  console.error("README.md is missing TOC markers.");
  process.exit(1);
}

const next =
  content.slice(0, startIndex + start.length) +
  "\n" +
  toc +
  "\n" +
  content.slice(endIndex);

fs.writeFileSync(readmePath, next);
console.log(`Updated TOC with ${tips.length} tips`);

