"use strict";

var fs = require("fs");
var path = require("path");
var assert = require("assert");
var vm = require("vm");

var ROOT = path.resolve(__dirname, "..");
var passed = 0;

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log("PASS  " + name);
  } catch (err) {
    console.error("FAIL  " + name);
    console.error("      " + (err && err.message ? err.message : String(err)));
    process.exitCode = 1;
  }
}

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

test("Required project files exist", function () {
  var files = [
    "index.html",
    "manifest.json",
    "sw.js",
    "icon.svg",
    "vercel.json",
    "Dockerfile",
    "nginx.conf",
    ".dockerignore",
    "README.md",
    "LICENSE",
    "CHANGELOG.md",
    "CONTRIBUTING.md",
    "SECURITY.md",
    "docs/ARCHITECTURE.md"
  ];
  var i;
  for (i = 0; i < files.length; i++) {
    assert(fs.existsSync(path.join(ROOT, files[i])), "Missing file: " + files[i]);
  }
});

test("manifest.json is valid and complete", function () {
  var m = JSON.parse(read("manifest.json"));
  assert(m.name && m.short_name, "Missing name/short_name");
  assert.strictEqual(m.display, "standalone");
  assert(Array.isArray(m.icons) && m.icons.length > 0, "Missing icons");
  assert(fs.existsSync(path.join(ROOT, m.icons[0].src)), "Icon file missing: " + m.icons[0].src);
});

test("vercel.json is valid JSON with PWA headers", function () {
  var v = JSON.parse(read("vercel.json"));
  assert.strictEqual(v.version, 2);
  assert(Array.isArray(v.headers) && v.headers.length >= 2, "Expected headers config");
});

test("nginx.conf has balanced braces and health endpoint", function () {
  var conf = read("nginx.conf");
  var openCount = (conf.match(/\{/g) || []).length;
  var closeCount = (conf.match(/\}/g) || []).length;
  assert.strictEqual(openCount, closeCount, "Unbalanced braces in nginx.conf");
  assert(conf.indexOf("/health") !== -1, "Missing /health endpoint");
});

test("Dockerfile references valid static files", function () {
  var df = read("Dockerfile");
  assert(df.indexOf("FROM nginx:alpine") !== -1, "Unexpected base image");
  assert(df.indexOf("index.html") !== -1, "Missing index.html COPY");
  assert(df.indexOf("EXPOSE 80") !== -1, "Missing EXPOSE 80");
});

test("icon.svg is valid SVG markup", function () {
  var svg = read("icon.svg");
  assert(svg.indexOf("<svg") !== -1 && svg.indexOf("</svg>") !== -1, "Invalid SVG");
});

test("index.html structure, CSS braces, and no external CDNs", function () {
  var html = read("index.html");
  assert.strictEqual((html.match(/<!DOCTYPE html>/gi) || []).length, 1, "Expected exactly 1 DOCTYPE");
  assert.strictEqual((html.match(/<body\b/gi) || []).length, 1, "Expected exactly 1 <body>");
  assert.strictEqual((html.match(/<script>/g) || []).length, 1, "Expected exactly 1 inline <script>");

  var styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
  assert(styleMatch, "Missing <style> block");
  var css = styleMatch[1];
  var cOpen = (css.match(/\{/g) || []).length;
  var cClose = (css.match(/\}/g) || []).length;
  assert.strictEqual(cOpen, cClose, "Unbalanced CSS braces");

  assert(html.indexOf("cdn.jsdelivr") === -1 && html.indexOf("unpkg.com") === -1 && html.indexOf("fonts.googleapis") === -1, "Unexpected external CDN dependency");
});

test("index.html inline JS is syntactically valid and ES5-compatible", function () {
  var html = read("index.html");
  var scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
  assert(scriptMatch, "Missing <script> block");
  var js = scriptMatch[1];

  // Parse via vm.Script (syntax check without executing DOM code)
  new vm.Script(js, { filename: "index.html#inline" });

  var forbidden = [
    { re: /\bconst\s+/, name: "const" },
    { re: /\blet\s+/, name: "let" },
    { re: /=>/, name: "arrow function" },
    { re: /\?\?/, name: "nullish coalescing" },
    { re: /\?\./, name: "optional chaining" },
    { re: /\.replaceAll\(/, name: "replaceAll" },
    { re: /crypto\.randomUUID/, name: "crypto.randomUUID" }
  ];
  var i;
  for (i = 0; i < forbidden.length; i++) {
    assert(!forbidden[i].re.test(js), "Non-ES5 syntax found: " + forbidden[i].name);
  }
});

test("Every $('id') reference in JS matches an element id in HTML", function () {
  var html = read("index.html");
  var scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
  var js = scriptMatch[1];

  var htmlIds = {};
  var idRe = /\bid="([^"]+)"/g;
  var m;
  while ((m = idRe.exec(html)) !== null) {
    htmlIds[m[1]] = true;
  }

  var refRe = /\$\("([^"]+)"\)/g;
  var missing = [];
  while ((m = refRe.exec(js)) !== null) {
    if (!htmlIds[m[1]]) {
      missing.push(m[1]);
    }
  }
  assert.strictEqual(missing.length, 0, "Missing HTML IDs: " + missing.join(", "));
});

test("No duplicate top-level STORAGE_* declarations", function () {
  var html = read("index.html");
  var js = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  var seen = {};
  var re = /\bvar\s+(STORAGE_[A-Z0-9_]+)\b/g;
  var m;
  while ((m = re.exec(js)) !== null) {
    assert(!seen[m[1]], "Duplicate declaration: " + m[1]);
    seen[m[1]] = true;
  }
});

test("sw.js syntax and core asset list are valid", function () {
  var sw = read("sw.js");
  new vm.Script(sw, { filename: "sw.js" });
  assert(sw.indexOf("index.html") !== -1, "sw.js must cache index.html");
  assert(sw.indexOf("manifest.json") !== -1, "sw.js must cache manifest.json");
  assert(sw.indexOf("icon.svg") !== -1, "sw.js must cache icon.svg");
});

console.log("\nAll checks finished: " + passed + " passed.");
