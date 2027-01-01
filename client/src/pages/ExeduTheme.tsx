import ExeduHero from "./ExeduHero";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&family=Sora:wght@700;800&display=swap');
.ex-page{font-family:'Manrope',ui-sans-serif,system-ui,sans-serif}
.ex-page :is(h1,h2){font-family:'Sora','Manrope',sans-serif}

/* Video banner */
.ex-page section:has(> video){isolation:isolate;background:#F9F9F9;color:#0B0B0C;border:1px solid #0b0b0c1a;border-radius:32px;box-shadow:0 30px 70px -40px #00000080}
.ex-page section:has(> video) :is(h1,h2,p,span,div){color:#0B0B0C}
.ex-page section:has(> video) [class~="bg-[#EDEAFF]"]{background:#ffffffd9}
.ex-page section:has(> video) > div.grid > div{transform:none;box-shadow:none}

/* Panels */
.ex-page section[class*="bg-"]:not(:has(> video)),
.ex-page aside > div{border-color:#0b0b0c1a;border-radius:28px;box-shadow:0 18px 50px -34px #00000080;transition:box-shadow .3s,border-color .3s}
.ex-page section[class*="bg-"]:not(:has(> video)):hover{border-color:#0b0b0c66;box-shadow:0 26px 60px -34px #000000a0}
.ex-page form section div.grid > div{transform:none!important;box-shadow:none!important}

/* Black and white accents */
[class~="bg-[#F7F6F2]"],[class~="bg-[#F6F7FB]"],[class~="bg-[#F7F8FC]"]{background:#F9F9F9}
.ex-page [class~="bg-[#FBFAF7]"]{background:#fff}
.ex-page [class~="border-[#EAE7DF]"]{border-color:#0b0b0c1a}
.ex-page :is([class~="bg-[#F0EEFF]"],[class~="bg-[#EDEAFF]"],[class~="bg-violet-50"]){background-color:#f0f0f2}
.ex-page [class~="bg-[#6255E7]"]{background:#0B0B0C;color:#fff}
.ex-page [class~="bg-[#6255E7]"] *{color:#fff!important}
.ex-page :is([class~="text-[#6255E7]"],[class*="text-violet-"]){color:#0B0B0C}
.ex-page [class~="bg-gradient-to-r"][class~="from-[#6255E7]"]{background-image:linear-gradient(to right,#0B0B0C,#323236);color:#fff}
.ex-page [role="switch"][aria-checked="true"]{background:#0B0B0C}

/* Inputs */
.ex-page :is(input,textarea,select){border-radius:16px}
.ex-page :is(input,textarea,select):focus{border-color:#0B0B0C;box-shadow:0 0 0 4px #0000001a}
`;

export default function ExeduTheme() {
  return (
    <>
      <ExeduHero />
      <style>{css}</style>
    </>
  );
}