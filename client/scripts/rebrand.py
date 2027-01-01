#!/usr/bin/env python3
"""Run from the frontend root. Dry run by default; add --apply to write."""
import re, sys, pathlib
apply = "--apply" in sys.argv
grad = "from-[#7541FF] via-[#9630FF] to-[#C11AFF]"

# Homepage-only changes (run before the colour map)
home = [
 ("${grad} font-bold text-white shadow-lg shadow-[#9630FF]/40", "bg-[#F7F6F2] font-bold text-[#0B0B0C] shadow-lg shadow-black/30"),
 ("outline-[#C11AFF]", "outline-[#C8AD7F]"),
 ("justify-center rounded-full ${grad} text-xl", "justify-center rounded-full bg-[#C8AD7F] text-[#0B0B0C] text-xl"),
 ("h-1 w-4/5 rounded-full ${grad}", "h-1 w-4/5 rounded-full bg-[#C8AD7F]"),
 ("bg-[#21152F] p-4 text-white", "bg-[#2A2926] p-4 text-white"),
 ("from-[#a98bff] via-[#ee9cff] to-[#a98bff]", "from-[#C8AD7F] via-[#F3E9D2] to-[#C8AD7F]"),
 ("hover:text-[#7541FF] sm:px-4", "hover:text-[#C8AD7F] sm:px-4"),
 ('text-[#9630FF]" />\n                  {item}', 'text-[#C8AD7F]" />\n                  {item}'),
 ("bg-[#C11AFF]/20 blur-3xl", "bg-white/5 blur-3xl"),
 ("bg-[#7541FF]/20 blur-3xl", "bg-white/5 blur-3xl"),
 ("bg-[#9630FF]/60", "bg-[#C8AD7F]/50"),
 ('className="h-9 w-auto sm:h-14"', 'className="h-9 w-auto brightness-0 invert sm:h-14"'),
 ('src="/videos/exedu-hero.mp4"', 'src="/videos/exedu-hero.mp4?v=2"\n      poster="/videos/exedu-hero-poster.jpg"'),
 ("rounded-b-[36px] bg-[#21152F] text-white", "rounded-b-[36px] bg-[#0B0B0C] bg-[url('/videos/exedu-hero-poster.jpg')] bg-cover text-white"),
]
colours = {
 "7541FF":"806635", "9630FF":"806635", "C11AFF":"94773F", "21152F":"0B0B0C",
 "120A1C":"0B0B0C", "F8F6FC":"F7F6F2", "6F6B78":"5F5E5A", "939597":"76746E",
 "E6CCFF":"E7D9BD", "D9B8FF":"E7D9BD",
}
files = [p for p in pathlib.Path("src").rglob("*") if p.suffix in {".tsx",".ts",".jsx",".js",".css"}]
files += [p for p in map(pathlib.Path, ["index.html","tailwind.config.js","tailwind.config.ts"]) if p.exists()]
if not files: sys.exit("No files found. Run this from the folder that contains src/.")
skipped, missed = [], []
for p in files:
    low = str(p).lower()
    # CV designs and PDF output must keep their own colours
    if ("template" in low or "pdf" in low) and not re.search("gallery|page", p.name, re.I):
        skipped.append(str(p)); continue
    old = s = p.read_text(encoding="utf-8")
    if p.name == "HomePage.tsx":
        for a, b in home:
            if a not in s: missed.append(a)
            s = s.replace(a, b)
        s = s.replace("family=Sora", "family=Manrope").replace("'Sora'", "'Manrope'")
    s = s.replace(grad, "from-[#0B0B0C] via-[#1C1C1F] to-[#35322C]")
    for a, b in colours.items():
        s = re.sub("#" + a, "#" + b, s, flags=re.I)
    s = re.sub(r"\b(violet|purple|indigo|fuchsia)-(\d{2,3})\b", r"stone-\2", s)
    if s != old:
        print(("updated " if apply else "would update ") + str(p))
        if apply: p.write_text(s, encoding="utf-8")
print("\nSkipped (CV templates/PDF):", *skipped, sep="\n  ")
if missed: print("\nHomepage edits not matched:", *missed, sep="\n  ")
