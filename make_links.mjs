#!/usr/bin/env node
import fs from "node:fs";

const args = process.argv.slice(2);
let base = "https://sergi4595-ctrl.github.io/tron-fireworks/";
let file = "", out = "", fmt = "text", lang = "pl";
const rawNames = [];

for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--base" && args[i + 1]) base = args[++i];
  else if (a === "--file" && args[i + 1]) file = args[++i];
  else if (a === "--out" && args[i + 1]) out = args[++i];
  else if (a === "--lang" && args[i + 1]) lang = args[++i].toLowerCase().startsWith("en") ? "en" : "pl";
  else if (a === "--json") fmt = "json";
  else if (a === "--csv") fmt = "csv";
  else if (a === "--help" || a === "-h") {
    console.log("Usage / Użycie: node make_links.mjs [Name1 Name2 ...] [--file names.txt] [--lang pl|en] [--json|--csv] [--out file] [--base url]");
    process.exit(0);
  } else rawNames.push(a);
}

const splitNames = txt => txt.split(/\r?\n/).flatMap(l => l.trim().startsWith("#") ? [] : l.split(",")).map(s => s.trim().slice(0, 24)).filter(Boolean);
if (file) rawNames.push(...splitNames(fs.readFileSync(file, "utf8")));
if (!rawNames.length && !process.stdin.isTTY) rawNames.push(...splitNames(fs.readFileSync(0, "utf8")));

const names = [...new Set(rawNames.map(s => s.trim().slice(0, 24)).filter(Boolean))];
if (!names.length) {
  console.error("Brak imion. Podaj je jako argumenty lub przez --file names.txt");
  process.exit(1);
}

const items = names.map(name => {
  const u = new URL(base);
  u.searchParams.set("to", name);
  if (lang === "en") u.searchParams.set("lang", "en");
  const url = u.toString();
  const msg = lang === "en" ? `${name}, launch fireworks with me! 🎆 ${url}` : `${name}, odpal ze mną fajerwerki! 🎆 ${url}`;
  return { name, url, message: msg };
});

const q = s => `"${String(s).replace(/"/g, '""')}"`;
let result;
if (fmt === "json") result = JSON.stringify(items, null, 2);
else if (fmt === "csv") result = ["name,url,message", ...items.map(x => `${q(x.name)},${q(x.url)},${q(x.message)}`)].join("\n");
else result = items.map(x => `${x.name} -> ${x.url}`).join("\n");

if (out) fs.writeFileSync(out, result + "\n", "utf8");
else console.log(result);
