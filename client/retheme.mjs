// Run from your project root:  node retheme.mjs
import fs from "node:fs";
import path from "node:path";

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);

function edit(suffix, change) {
  const file = walk("src").find((f) => f.replaceAll("\\", "/").endsWith(suffix));
  if (!file) return console.log("NOT FOUND:", suffix);
  if (!fs.existsSync(file + ".bak")) fs.copyFileSync(file, file + ".bak");
  fs.writeFileSync(file, change(fs.readFileSync(file, "utf8")));
  console.log("Updated:", file);
}

const swap = (s, pairs) => pairs.reduce((out, [a, b]) => out.replaceAll(a, b), s);
const colors = (s, map) => s.replace(/#[0-9A-Fa-f]{6}/g, (hex) => map[hex.toUpperCase()] ?? hex);
const group = (to, list) => Object.fromEntries(list.split(" ").map((h) => ["#" + h, to]));

const gold = {
  ...group("#0B0B0C", "C8AD7F 806635 6E572E"),
  "#E7D9BD": "#FFFFFF", "#E7E4DD": "#E4E4E7", "#F7F6F2": "#F9F9F9", "#76746E": "#62626A",
};
const purple = {
  ...group("#0B0B0C", "9630FF 7541FF C11AFF B34AFF D56DFF 21152F BFA3FF D59BFF FFB6E9 C5A7FF D8BCFF D9B9FF"),
  ...group("#323236", "E18AFF"),
  ...group("#E4E4E7", "EDE5F7 EDE5FC F1ECF6 F0EBF6 EDE5FF"),
  ...group("#A1A1AA", "DCCBFF CDB6FF"),
  ...group("#F4F4F5", "FBF9FF FCFAFF F5EEFF FCEEFF F6F0FF"),
  ...group("#62626A", "9891A3 81798D AAA3B4"),
  "#F8F6FC": "#F9F9F9",
};

edit("layout/Header.tsx", (s) => colors(s, gold));

edit("layout/Sidebar.tsx", (s) => {
  if (!s.includes("rounded-r-[28px] bg-[#0B0B0C]")) return s; // already light
  s = swap(s, [
    ["bg-[#F7F6F2] !text-[#0B0B0C] shadow-lg shadow-black/40", "bg-[#0B0B0C] !text-white shadow-lg shadow-black/25"],
    ["!text-white/70 hover:translate-x-1 hover:bg-white/10 hover:!text-white", "!text-[#45454B] hover:translate-x-1 hover:bg-black/5 hover:!text-[#0B0B0C]"],
    ['"bg-[#0B0B0C] text-[#C8AD7F]" : "bg-white/10"', '"bg-white text-[#0B0B0C]" : "bg-black/5"'],
    ["bg-[#C8AD7F] py-3.5 text-sm font-bold text-[#0B0B0C]", "bg-[#0B0B0C] py-3.5 text-sm font-bold !text-white"],
    ["bg-[#C8AD7F] text-sm font-bold text-[#0B0B0C]", "bg-[#0B0B0C] text-sm font-bold !text-white"],
    ["rounded-r-[28px] bg-[#0B0B0C]", "rounded-r-[28px] border-r border-black/10 bg-white"],
    ["/videos/exedu-hero.mp4?v=3", "/videos/exedu-hero.mp4?v=6"],
    ["object-cover opacity-35", "object-cover object-bottom opacity-60"],
    ["from-[#0B0B0C] via-[#0B0B0C]/70 to-[#0B0B0C]", "from-white via-white/80 to-white/30"],
    [" brightness-0 invert", ""],
    ["hover:bg-red-400/15 hover:text-red-300", "hover:bg-red-50 hover:text-red-600"],
  ]);
  s = s.replace(/(?<![!-])text-white(\/\d+)?/g, "text-[#0B0B0C]$1")
    .replaceAll("text-[#0B0B0C]/45", "text-[#62626A]")
    .replaceAll("text-[#0B0B0C]/55", "text-[#62626A]")
    .replaceAll("border-white/", "border-black/")
    .replaceAll("bg-white/10", "bg-black/5");
  return colors(s, gold);
});

edit("DashboardPage.tsx", (s) => {
  const start = s.indexOf("{/* Welcome Hero */}");
  const end = s.indexOf("{/* Loading */}");
  if (start >= 0 && end > start) {
    let hero = swap(s.slice(start, end), [
      ["bg-[#21152F] shadow-2xl", "border border-black/10 bg-[#F9F9F9] shadow-2xl"],
      ["bg-gradient-to-r from-[#7541FF] to-[#C11AFF] px-6 py-4 text-sm font-bold text-white", "bg-[#0B0B0C] px-6 py-4 text-sm font-bold !text-white"],
      ["text-xs font-black text-white shadow-lg", "text-xs font-black !text-white shadow-lg"],
    ]);
    hero = hero.replace(/^.*blur-\[(90|100)px\].*\r?\n/gm, "")
      .replace(/(?<![!-])text-white\/(55|40)/g, "text-[#45454B]")
      .replace(/(?<![!-])text-white(?![\/\w])/g, "text-[#0B0B0C]")
      .replace(/border-white(\/\[[\d.]+\]|\/\d+)/g, "border-black/15")
      .replace(/bg-white\/(\[[\d.]+\]|\d+)/g, "bg-white/80");
    s = s.slice(0, start) + hero + s.slice(end);
  }
  return colors(s, purple);
});

// My CVs, Analytics and CV builder
const pages = {
  ...group("#0B0B0C", "6255E7 7541FF 9630FF C11AFF B34AFF D56DFF 17182B 21152F 211B55 BFA3FF FFB6E9 D9BFFF B99AFF"),
  ...group("#323236", "5144D5 8B7CF6"),
  ...group("#52525B", "A78BFA 8A80EA A98AFF"),
  ...group("#A1A1AA", "B2ABEF C9C2FA CDB6FF DCCBFF D7C3FF"),
  ...group("#D4D4D8", "D4D0F5 D8D3F7"),
  ...group("#E4E4E7", "E5E0FF E2DDFB E7E5EF ECECF3 F0F0F5 EAE7DF F0EEE8 EDE5F7 EDE5FF F1ECF6 E5D8FF E6D5FF"),
  ...group("#F4F4F5", "EDEAFF EEEAFB F1EFFF F6F4FF F5EEFF FCEEFF FBF9FF F4EFFB"),
  ...group("#F9F9F9", "F7F6F2 F7F8FC F8F6FC FBFAF7 FAFAFD"),
  ...group("#62626A", "9998A0 A5A19A A5A2B8 858397 777783 77738F 8C8B96 81798D 9891A3 A59DAF C0B8CA B0A9B8 9B8DAE 555064"),
};

function lightHero(s, from, to) {
  const start = s.indexOf(from), end = s.indexOf(to);
  if (start < 0 || end < start) return s;
  const hero = s.slice(start, end)
    .replace(/bg-\[#(21152F|211B55)\]/, "border border-black/10 bg-[#F9F9F9]")
    .replace(/(to-\[#C11AFF\][^"]*?)(?<![!-])text-white/g, "$1!text-white")
    .replace(/^.*pointer-events-none.*blur-(3xl|\[90px\]).*\r?\n/gm, "")
    .replace(/(?<![!-])text-white\/(\[[\d.]+\]|\d+)/g, "text-[#45454B]")
    .replace(/(?<![!-])text-white(?![\/\w])/g, "text-[#0B0B0C]")
    .replace(/text-violet-\d+(\/\d+)?/g, "text-[#45454B]")
    .replace(/border-white(\/\[[\d.]+\]|\/\d+)/g, "border-black/15")
    .replace(/bg-transparent|bg-white\/(\[[\d.]+\]|\d+)/g, "bg-white/80");
  return s.slice(0, start) + hero + s.slice(end);
}

const recolor = (s) => s
  .replace(/#[0-9A-Fa-f]{6}/g, (hex) => pages[hex.toUpperCase()] ?? hex)
  .replace(/rgba\(23,24,43,/g, "rgba(0,0,0,")
  .replace(/violet-(50|100)\b/g, "zinc-100")
  .replace(/violet-/g, "zinc-");

const page = (name, change) => edit("/" + name, (s) => recolor(change(s)));

page("CVListPage.tsx", (s) => lightHero(s, "{/* Hero */}", "{/* Statistics */}"));

page("AnalyticsPage.tsx", (s) =>
  lightHero(s, "{/* Editorial Hero */}", "{/* Loading */}").replace("md:ml-[260px]", "md:ml-[268px]"));

page("CVBuilderPage.tsx", (s) => {
  // add the wave video to the builder's title banner
  if (!s.includes("<ExeduHero")) {
    s = s
      .replace('import StudioTheme from "./StudioTheme";', 'import StudioTheme from "./StudioTheme";\nimport ExeduHero from "./ExeduHero";')
      .replace(
        /<section className="mb-7 overflow-hidden([^"]*)">(\s*)<div className="grid gap-6/,
        '<section className="relative isolate mb-7 overflow-hidden$1">$2<ExeduHero />$2<div className="relative z-10 grid gap-6');
  }
  return s;
});

// User guide, Profile, Templates and Settings
Object.assign(pages, {
  ...group("#0B0B0C", "D8BCFF D59BFF A77BFF"),
  ...group("#323236", "392052"),
  "#D6B8FF": "#FFFFFF",
  ...group("#A1A1AA", "B49AE7"),
  ...group("#E4E4E7", "E4E0F8"),
  ...group("#F4F4F5", "F3EDFF F5F0FC F2E9FF F8F4FF F8F7FF F0EEFF F0EDFF"),
  ...group("#62626A", "A49AAF B0A8BA AAA3B4 62596E C0BDC5 555563"),
});

const wider = (s) => s.replaceAll("md:ml-[260px]", "md:ml-[268px]");

page("UserGuidePage.tsx", (s) => {
  s = lightHero(s, "{/* Hero */}", "{/* Search */}");
  if (!s.includes("<ExeduHero")) {
    s = s
      .replace('import Sidebar from', 'import ExeduHero from "./ExeduHero";\nimport Sidebar from')
      .replace(/(\{\/\* Hero \*\/\}\s*<section[^>]*>)/, "$1\n<ExeduHero />");
  }
  return s;
});

page("ProfilePage.tsx", (s) => {
  s = swap(s, [
    ["bg-gradient-to-br from-[#29264B] via-[#39316E] to-[#6255E7]", "border border-black/10 bg-[#F9F9F9]"],
    ["rounded-full bg-white/20", "rounded-full bg-black/10"],
    ["rounded-full bg-white transition-all", "rounded-full bg-[#0B0B0C] transition-all"],
    ["border-[#39316E]", "border-white"],
    ["bg-blue-50 text-blue-600", "bg-zinc-100 text-[#0B0B0C]"],
  ]);
  return wider(lightHero(s, "{/* Profile Overview */}", "{/* Completion Details */}"));
});

page("TemplateGalleryPage.tsx", wider);

page("SettingsPage.tsx", (s) => {
  s = s.replace("bg-gradient-to-br from-[#211B4B] via-[#30236E] to-[#6255E7]", "border border-black/10 bg-[#F9F9F9]");
  return wider(lightHero(s, "{/* HERO */}", "{/* SETTINGS NAVIGATION */}"));
});

// Public CV page
edit("/PublicCVPage.tsx", (s) => {
  // These two colors belong to the CV design itself, so set them aside while recoloring the page.
  s = s.replace(/"#6255E7",(\s*secondary)/, '"__CV_PRIMARY__",$1').replace('"#A78BFA",', '"__CV_SECONDARY__",');
  s = recolor(s).replace("__CV_PRIMARY__", "#6255E7").replace("__CV_SECONDARY__", "#A78BFA");

  // add the wave video to the name banner
  if (!s.includes("<ExeduHero")) {
    s = swap(s, [
      ['import StudioTheme from "./StudioTheme";', 'import StudioTheme from "./StudioTheme";\nimport ExeduHero from "./ExeduHero";'],
      ['<section className="mb-6 flex', '<section className="relative isolate overflow-hidden mb-6 flex'],
    ])
      .replace(/(\{\/\* Page actions \*\/\}\s*<section[^>]*>)(\s*)<div>/, '$1$2<ExeduHero />$2<div className="relative">')
      .replace('className="inline-flex shrink-0 items-center', 'className="relative inline-flex shrink-0 items-center');
  }
  return s;
});