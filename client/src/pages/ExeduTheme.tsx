import ExeduHero from "./ExeduHero";

const css = `
/* Video banner */
.ex-page section:has(> video){isolation:isolate;background:#21152F;color:#fff;border:0;border-radius:36px;box-shadow:0 30px 70px -30px #9630ffaa}
.ex-page section:has(> video) :is(h1,h2,p,span,div):not([class~="bg-white"]){color:#fff}
.ex-page section:has(> video) [class~="bg-[#EDEAFF]"]{background:#ffffff26}
.ex-page section:has(> video) > div.grid > div{transform:none;box-shadow:none}

/* Panels */
.ex-page section[class*="bg-"]:not(:has(> video)),
.ex-page aside > div{border-color:#9630ff26;border-radius:28px;box-shadow:0 18px 50px -30px #7541ff99;transition:box-shadow .3s,border-color .3s}
.ex-page section[class*="bg-"]:not(:has(> video)):hover{border-color:#9630ff66;box-shadow:0 26px 60px -30px #9630ffaa}
.ex-page form section div.grid > div{transform:none!important;box-shadow:none!important}

/* Brand colours */
[class~="bg-[#F7F6F2]"],[class~="bg-[#F6F7FB]"],[class~="bg-[#F7F8FC]"]{background:#F8F6FC}
.ex-page [class~="bg-[#FBFAF7]"]{background:#fff}
.ex-page [class~="border-[#EAE7DF]"]{border-color:#9630ff26}
.ex-page :is([class~="bg-[#F0EEFF]"],[class~="bg-[#EDEAFF]"],[class~="bg-violet-50"]){background-color:#f3ebff}
.ex-page [class~="bg-gradient-to-r"][class~="from-[#6255E7]"]{background-image:linear-gradient(to right,#7541FF,#C11AFF)}
.ex-page [role="switch"][aria-checked="true"]{background:linear-gradient(90deg,#7541FF,#C11AFF)}

/* Inputs */
.ex-page :is(input,textarea,select){border-radius:16px}
.ex-page :is(input,textarea,select):focus{border-color:#7541FF;box-shadow:0 0 0 4px #9630ff26}
`;

export default function ExeduTheme() {
  return (
    <>
      <ExeduHero />
      <style>{css}</style>
    </>
  );
}