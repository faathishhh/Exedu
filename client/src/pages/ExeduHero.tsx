const css = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&display=swap');
.ex-page{font-family:'Sora',ui-sans-serif,system-ui,sans-serif}
.ex-page > *{animation:exUp .7s cubic-bezier(.2,.7,.2,1) backwards}
.ex-page > :nth-child(2){animation-delay:.1s}
.ex-page > :nth-child(3){animation-delay:.2s}
.ex-page > :nth-child(4){animation-delay:.3s}
.ex-page > :nth-child(n+5){animation-delay:.4s}

/* Hero banner */
.ex-page > section:first-child{background-color:#21152F;border-radius:36px;box-shadow:0 30px 70px -30px #9630ffaa;min-height:300px}

/* Cards */
.ex-page section.grid > div:not([class*="z-10"]),
.ex-page section > div.grid > div,
.ex-page article{
  border-color:#9630ff26;
  box-shadow:0 14px 40px -24px #7541ff80;
  transition:transform .3s,box-shadow .3s,border-color .3s;
}
.ex-page section.grid > div:not([class*="z-10"]):hover,
.ex-page section > div.grid > div:hover,
.ex-page article:hover{
  transform:translateY(-5px);
  border-color:#9630ff80;
  box-shadow:0 28px 55px -24px #9630ff99;
}

/* Brand colours (replaces the older indigo on Analytics) */
.ex-page [class~="bg-[#6255E7]"]{background:linear-gradient(90deg,#7541FF,#9630FF,#C11AFF)}
.ex-page [class~="text-[#6255E7]"]{color:#7541FF}
.ex-page [class~="from-[#6255E7]"]{background-image:linear-gradient(to top,#7541FF,#C11AFF)}

/* Table rows and buttons */
.ex-page tbody tr:hover{background:#9630ff0d}
.ex-page button:not(:disabled):active{transform:scale(.97)}
.ex-page button:focus-visible{outline:2px solid #7541FF;outline-offset:3px}

@keyframes exUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.ex-page,.ex-page *{animation:none!important;transition:none!important}}
`;

export default function ExeduHero() {
  return (
    <>
      <style>{css}</style>
      <video
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover motion-reduce:hidden"
        src="/videos/exedu-hero.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#21152F]/95 via-[#21152F]/65 to-[#21152F]/20" />
    </>
  );
}