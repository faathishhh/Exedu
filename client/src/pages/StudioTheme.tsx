import ExeduHero from "./ExeduHero";

// Child selectors (>) keep every rule away from the CV preview and PDF.
const bar = ".ex-studio > header, .ex-public > header";
const panels =
  ".ex-studio > main > section, .ex-studio > main > div > aside, .ex-studio > main > div > section:first-of-type, .ex-public > div > section:first-of-type";
const all = `${bar}, ${panels}`;

const css = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&family=Sora:wght@700;800&display=swap');
.ex-studio,.ex-public{background:radial-gradient(#0b0b0c1f 1px,transparent 1.5px) 0 0/22px 22px,#F9F9F9!important}
:is(${all}){font-family:'Manrope',ui-sans-serif,system-ui,sans-serif}
:is(${all}) :is(h1,h2){font-family:'Sora','Manrope',sans-serif}

/* Glass top bar */
:is(${bar}){background:#ffffffd9;backdrop-filter:blur(18px);border-color:#0b0b0c1a;box-shadow:0 10px 30px -24px #000}

/* Panels */
:is(${panels}){border-color:#0b0b0c1a;border-radius:28px;box-shadow:0 20px 55px -34px #00000080}

/* Video banner */
:is(${panels}):has(> video){isolation:isolate;position:relative;overflow:hidden;background:#F9F9F9;color:#0B0B0C;border:1px solid #0b0b0c1a}
:is(${panels}):has(> video) :is(h1,h2,p,span,div){color:#0B0B0C}
:is(${panels}):has(> video) :is([class~="bg-white"],[class~="bg-[#EDEAFF]"]){background:#ffffffd9;border-color:#0b0b0c26;backdrop-filter:blur(10px)}

/* Black accents */
:is(${all}) :is([class~="bg-[#6255E7]"]){background:#0B0B0C;color:#fff}
:is(${all}) :is([class~="bg-[#6255E7]"]) *{color:#fff!important}
:is(${all}) :is([class~="text-[#6255E7]"],[class*="text-violet-"]){color:#0B0B0C}
:is(${panels}) :is([class~="bg-[#F1EFFF]"],[class~="bg-[#F6F4FF]"],[class~="bg-violet-50"]){background-color:#f0f0f2}
:is(${panels}) :is([class~="bg-[#FBFAF7]"]){background-color:#fff}

/* Form fields and buttons */
.ex-studio > main > div > section:first-of-type :is(input,textarea,select){border-radius:16px}
.ex-studio > main > div > section:first-of-type :is(input,textarea,select):focus{outline:none;border-color:#0B0B0C;box-shadow:0 0 0 4px #0000001a}
:is(${all}) button{transition:transform .2s,box-shadow .2s}
:is(${all}) button:not(:disabled):hover{transform:translateY(-2px);box-shadow:0 10px 20px -12px #0008}
@media (prefers-reduced-motion:reduce){:is(${all}) button{transition:none}}
`;

export default function StudioTheme() {
  return (
    <>
      <ExeduHero />
      <style>{css}</style>
    </>
  );
}