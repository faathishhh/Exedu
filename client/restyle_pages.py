#!/usr/bin/env python3
"""Run from the frontend root. Restyles Dashboard and My CVs, keeping .bak copies."""
import pathlib, re, shutil

# Buttons and filters first (exact class strings)
exact = {
  "bg-gradient-to-r from-[#7541FF] to-[#C11AFF] px-6 py-4 text-sm font-bold text-white":
    "bg-[#C8AD7F] px-6 py-4 text-sm font-bold text-[#0B0B0C]",
  "bg-gradient-to-r from-[#7541FF] to-[#9630FF] text-white":
    "bg-[#0B0B0C] text-[#E7D9BD]",
}
groups = {
  "806635": "7541FF 9630FF", "94773F": "C11AFF", "A88C55": "B34AFF",
  "C8AD7F": "D56DFF BFA3FF D59BFF C5A7FF DCCBFF CDB6FF D7C3FF B99AFF A98AFF",
  "F3E9D2": "FFB6E9 E18AFF", "E7D9BD": "D8BCFF D9BFFF D9B9FF E5D8FF E6D5FF",
  "0B0B0C": "21152F", "F7F6F2": "F8F6FC", "E7E4DD": "EDE5F7 F0EBF6 F1ECF6",
  "EEE8DA": "EDE5FF EDE5FC F4EFFB", "F3EEE2": "F5EEFF FCEEFF F6F0FF",
  "FBFAF6": "FBF9FF FCFAFF", "5F5E5A": "555064 777783",
  "76746E": "9891A3 A59DAF AAA3B4 B0A9B8 81798D 9B8DAE", "B5B1A6": "C0B8CA",
}
colours = {old: new for new, olds in groups.items() for old in olds.split()}

for name in ("DashboardPage.tsx", "CVListPage.tsx"):
    found = list(pathlib.Path("src").rglob(name))
    if not found:
        print("NOT FOUND:", name); continue
    for path in found:
        text = path.read_text(encoding="utf-8")
        backup = path.with_suffix(".tsx.bak")
        if not backup.exists(): shutil.copy(path, backup)
        for old, new in exact.items():
            text = text.replace(old, new)
        text = re.sub(r"#([0-9A-Fa-f]{6})\b",
                      lambda m: "#" + colours.get(m[1].upper(), m[1]), text)
        path.write_text(text, encoding="utf-8")
        print("restyled", path)