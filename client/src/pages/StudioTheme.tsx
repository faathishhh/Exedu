import ExeduHero from "./ExeduHero";

// Child selectors (>) keep every rule away from the CV preview and PDF.
const bar = ".ex-studio > header, .ex-public > header";
const panels =
  ".ex-studio > main > section, .ex-studio > main > div > aside, .ex-studio > main > div > section:first-of-type, .ex-public > div > section:first-of-type";
const all = `${bar}, ${panels}`;

const css = `
.ex-studio,.ex-public{background:radial-gradient(circle at 100% 0,#c11aff1f,transparent 40%),radial-gradient(circle at 0 60%,#7541ff1f,transparent 45%),#F8F6FC!important}
:is(${all}){font-family:'Sora',ui-sans-serif,system-ui,sans-serif}

/* Glass top bar */
:is(${bar}){background:#ffffffcc;backdrop-filter:blur(18px);border-color:#9630ff26;box-shadow:0 10px 30px -22px #7541ff}

/* Panels */
:is(${panels}){border-color:#9630ff26;border-radius:30px;box-shadow:0 20px 55px -32px #7541ffaa}

/* Video banner */
:is(${panels}):has(> video){isolation:isolate;position:relative;overflow:hidden;background:#21152F;color:#fff;border:0}
:is(${panels}):has(> video) :is(h1,h2,p,span,div){color:#fff}
:is(${panels}):has(> video) :is([class~="bg-white"],[class~="bg-[#EDEAFF]"]){background:#ffffff1f;border-color:#ffffff33;backdrop-filter:blur(10px)}

/* Brand colours */
:is(${all}) :is([class~="bg-[#6255E7]"]){background:linear-gradient(90deg,#7541FF,#9630FF,#C11AFF)}
:is(${all}) [class~="text-[#6255E7]"]{color:#7541FF}
:is(${panels}) :is([class~="bg-[#F1EFFF]"],[class~="bg-[#F6F4FF]"],[class~="bg-violet-50"]){background-color:#f3ebff}
:is(${panels}) :is([class~="bg-[#FBFAF7]"]){background-color:#fff}

/* Form fields and buttons */
.ex-studio > main > div > section:first-of-type :is(input,textarea,select){border-radius:16px}
.ex-studio > main > div > section:first-of-type :is(input,textarea,select):focus{outline:none;border-color:#7541FF;box-shadow:0 0 0 4px #9630ff26}
:is(${all}) button{transition:transform .2s,filter .2s}
:is(${all}) button:not(:disabled):hover{transform:translateY(-2px);filter:brightness(1.07)}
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