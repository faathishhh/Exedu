import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import {
  ArrowRight, CheckCircle2, Download, FileText,
  Globe, LayoutTemplate, ShieldCheck, Zap,
} from "lucide-react";

import { useAuth } from "../features/auth/hooks/useAuth";
import exeduLogo from "../assets/exedu-logo.png";

const VIDEO = "/videos/exedu-hero.mp4";
const POSTER = "/videos/exedu-hero-poster.jpg";

const solid = "ex-btn group inline-flex items-center justify-center gap-2 rounded-full bg-[#0B0B0C] font-bold !text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B0B0C]";
const outline = "ex-btn inline-flex items-center justify-center rounded-full border border-[#0B0B0C]/25 bg-white/80 font-bold !text-[#0B0B0C] backdrop-blur hover:border-[#0B0B0C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B0B0C]";

const features = [
  { icon: LayoutTemplate, title: "Beautiful templates", text: "Professional designs", span: "md:col-span-4" },
  { icon: Zap, title: "Easy editing", text: "Simple CV builder", span: "md:col-span-2" },
  { icon: Download, title: "PDF export", text: "Download your CV", span: "md:col-span-2" },
  { icon: Globe, title: "Public sharing", text: "Share your profile", span: "md:col-span-4" },
];

const steps = [
  { icon: LayoutTemplate, title: "Choose your design", text: "Explore professional CV templates and select a design that matches your career goals." },
  { icon: FileText, title: "Add your details", text: "Add your education, work experience, projects, skills, and certifications." },
  { icon: Globe, title: "Download and share", text: "Download your CV as a PDF or publish it to share your professional profile online." },
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&family=Sora:wght@700;800&display=swap');
.ex{font-family:'Manrope',ui-sans-serif,system-ui,sans-serif}
.ex-fade{-webkit-mask-image:linear-gradient(transparent,#000 35%);mask-image:linear-gradient(transparent,#000 35%)}
.ex h1,.ex h2{font-family:'Sora','Manrope',sans-serif}
.ex-dots{background-image:radial-gradient(#0b0b0c2e 1px,transparent 1.5px);background-size:22px 22px;-webkit-mask-image:radial-gradient(ellipse at 75% 30%,#000,transparent 65%);mask-image:radial-gradient(ellipse at 75% 30%,#000,transparent 65%)}
.ex-float{animation:exFloat 6s ease-in-out infinite;animation-delay:var(--d,0s)}
@keyframes exFloat{50%{transform:translateY(-12px)}}
.ex-write>*{animation:exWrite 9s ease both infinite}
.ex-write>:nth-child(2){animation-delay:0.25s}
.ex-write>:nth-child(3){animation-delay:0.50s}
.ex-write>:nth-child(4){animation-delay:0.75s}
.ex-write>:nth-child(5){animation-delay:1.00s}
.ex-write>:nth-child(6){animation-delay:1.25s}
.ex-write>:nth-child(7){animation-delay:1.50s}
.ex-write>:nth-child(8){animation-delay:1.75s}
.ex-write>:nth-child(9){animation-delay:2.00s}
.ex-write>:nth-child(10){animation-delay:2.25s}
.ex-write>:nth-child(11){animation-delay:2.50s}
.ex-write>:nth-child(12){animation-delay:2.75s}
.ex-scan{animation:exScan 4s ease-in-out infinite}
.ex-bar{transform-origin:left;animation:exBar 2.5s ease-in-out infinite alternate}
.ex-spin{animation:exSpin 6s linear infinite}
.ex-pulse{animation:exPulse 1.4s ease-in-out infinite}
@keyframes exWrite{0%{opacity:0;transform:translateX(-12px)}8%,90%{opacity:1;transform:none}100%{opacity:0}}
@keyframes exScan{0%{top:-20%}70%,100%{top:110%}}
@keyframes exBar{from{transform:scaleX(.4)}}
@keyframes exSpin{to{transform:rotate(360deg)}}
@keyframes exPulse{50%{opacity:.25}}
.ex-in{animation:exIn .8s cubic-bezier(.2,.7,.2,1) both;animation-delay:var(--d,0s)}
.ex-tilt{transform:perspective(1100px) rotateX(var(--rx,2deg)) rotateY(var(--ry,-6deg));transition:transform .35s ease-out}
.ex-btn{transition:transform .25s,box-shadow .25s,border-color .25s}
.ex-btn:hover{transform:translateY(-2px);box-shadow:0 12px 24px -12px #0006}
.rv{opacity:0;transform:translateY(24px);transition:opacity .7s,transform .7s;transition-delay:var(--d,0s)}
.rv.show{opacity:1;transform:none}
@keyframes exIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){
  .ex *{animation:none!important;transition:none!important}
  .rv{opacity:1;transform:none}
  .ex-tilt{transform:none}
  .ex-scan{display:none}
}`;

function HeroVideo() {
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setMoving(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const className = "ex-fade pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[45%] w-full object-cover object-bottom lg:h-[85%]";

  return moving ? (
    <video className={className} src={VIDEO} poster={POSTER} autoPlay loop muted playsInline preload="metadata" aria-hidden="true" />
  ) : (
    <img className={className} src={POSTER} alt="" />
  );
}

export default function HomePage() {
  const { isAuthenticated, isLoading } = useAuth();
  const pageRef = useRef<HTMLElement>(null);

  // Scroll reveal
  useEffect(() => {
    const items = pageRef.current?.querySelectorAll(".rv");
    if (!items) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.15 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [isLoading, isAuthenticated]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#F9F9F9]">
        <FileText size={28} className="animate-pulse text-[#0B0B0C]" />
        <p className="text-sm font-semibold text-[#5C5C63]">Loading EXEDU...</p>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    e.currentTarget.style.setProperty("--ry", `${x * 10}deg`);
    e.currentTarget.style.setProperty("--rx", `${-y * 8}deg`);
  };

  const untilt = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty("--rx");
    e.currentTarget.style.removeProperty("--ry");
  };

  const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

  return (
    <main ref={pageRef} className="ex min-h-screen overflow-hidden bg-[#F9F9F9] text-[#0B0B0C]">
      <style>{css}</style>

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#F9F9F9]">
        <div className="ex-dots pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
        <HeroVideo />

        <header className="mx-auto flex h-24 max-w-7xl items-center justify-between gap-2 px-5 sm:h-28 sm:px-8 lg:px-10">
          <Link to="/" className="shrink-0">
            <img src={exeduLogo} alt="EXEDU Hybrid Ai Education" className="h-8 w-auto sm:h-12" />
          </Link>
          <nav className="flex items-center gap-1 sm:gap-3">
            <Link to="/login" className="rounded-full px-2 py-2.5 text-xs font-semibold hover:bg-black/5 sm:px-4 sm:text-sm">
              Sign in
            </Link>
            <Link to="/register" className={`${solid} px-4 py-2.5 text-xs sm:px-6 sm:text-sm`}>
              Get started
            </Link>
          </nav>
        </header>

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-32 pt-12 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
          <div className="max-w-2xl">
            <h1 className="ex-in text-[40px] font-extrabold leading-[1.18] tracking-[-0.045em] sm:text-6xl lg:text-[68px]">
              Your next opportunity starts with a{" "}
              <span className="inline-block -rotate-1 rounded-2xl bg-[#0B0B0C] px-4 pb-1 text-white">better CV.</span>
            </h1>
            <p className="ex-in mt-7 max-w-xl text-sm leading-7 text-[#45454B] sm:text-base sm:leading-8" style={delay(0.15)}>
              Create a professional CV that tells your story. Choose a design, add
              your experience, showcase your skills, and share your profile with confidence.
            </p>
            <div className="ex-in mt-9 flex flex-col gap-3 sm:flex-row" style={delay(0.3)}>
              <Link to="/register" className={`${solid} px-7 py-4 text-sm`}>
                Create your CV for free
                <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </Link>
              <Link to="/login" className={`${outline} px-7 py-4 text-sm`}>
                Sign in to EXEDU
              </Link>
            </div>
            <div className="ex-in mt-8 flex flex-wrap gap-x-6 gap-y-3" style={delay(0.45)}>
              {["Easy to build", "Professional designs", "Download as PDF"].map((item) => (
                <span key={item} className="flex items-center gap-2 text-xs font-semibold text-[#45454B]">
                  <CheckCircle2 size={15} className="text-[#0B0B0C]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* CV preview */}
          <div className="ex-in mx-auto w-full max-w-[470px]" style={delay(0.3)}>
            <div className="ex-float">
              <div onPointerMove={tilt} onPointerLeave={untilt} className="ex-tilt relative">
                {/* rotating light around the frame */}
                <div className="relative overflow-hidden rounded-[30px] p-[2px] shadow-[0_45px_90px_-25px_#000000aa]">
                  <div className="ex-spin absolute -inset-1/2 bg-[conic-gradient(#0B0B0C_0_65%,#fff_80%,#0B0B0C_95%)]" aria-hidden="true" />
                  <div className="relative rounded-[28px] bg-[#1C1C1F] p-3 sm:p-4">
                    <div className="flex items-center justify-between px-1 pb-3 text-white">
                      <p className="flex items-center gap-2 text-xs font-bold">
                        <FileText size={16} /> EXEDU Builder
                      </p>
                      <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold">
                        <span className="ex-pulse h-1.5 w-1.5 rounded-full bg-white" /> Live preview
                      </span>
                    </div>

                    <div className="relative grid min-h-[370px] grid-cols-[0.8fr_1.2fr] overflow-hidden rounded-2xl bg-white">
                      <div className="ex-scan pointer-events-none absolute left-0 z-10 h-16 w-full bg-gradient-to-b from-transparent via-[#77777f]/25 to-transparent" />
                      <div className="bg-[#2A2A2E] p-4 text-white">
                        <div className="ex-write">
                          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#BFC0C6] text-xl font-extrabold text-[#0B0B0C]">JD</div>
                          <p className="mt-4 text-center text-xs font-bold">John Doe</p>
                          <p className="mt-1 text-center text-[9px] text-white/80">UI/UX Designer</p>
                          <p className="mt-7 border-b border-white/20 pb-2 text-[10px] font-bold">Contact</p>
                          {["w-full", "w-4/5", "w-3/4"].map((w) => (
                            <div key={w} className={`mt-2 h-1.5 rounded-full bg-white/25 ${w}`} />
                          ))}
                          <p className="mt-7 border-b border-white/20 pb-2 text-[10px] font-bold">Skills</p>
                          {["UI Design", "Figma", "Prototyping", "Research"].map((skill, i) => (
                            <div key={skill} className="mt-3">
                              <p className="mb-1 text-[9px] text-white/80">{skill}</p>
                              <div className="ex-bar h-1 w-4/5 rounded-full bg-[#BFC0C6]" style={{ animationDelay: `${i * 0.3}s` }} />
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="ex-write p-4 sm:p-5">
                        <p className="text-lg font-extrabold">John Doe</p>
                        <p className="text-[10px] font-semibold">Creative Professional</p>
                        <div className="mt-3 h-1 w-12 rounded-full bg-[#0B0B0C]" />
                        <p className="mt-5 text-[10px] font-bold">Profile</p>
                        {["w-full", "w-full", "w-4/5"].map((w, i) => (
                          <div key={i} className={`mt-2 h-1.5 rounded-full bg-gray-200 ${w}`} />
                        ))}
                        <p className="mt-5 text-[10px] font-bold">Experience</p>
                        {[
                          ["Senior Designer", "Creative Studio, 2023 - Present"],
                          ["Junior Designer", "Design Agency, 2021 - 2023"],
                        ].map(([role, place]) => (
                          <div key={role} className="mt-3 border-l-2 border-[#1C1C1F]/30 pl-3">
                            <p className="text-[10px] font-bold">{role}</p>
                            <p className="text-[8px]">{place}</p>
                            <div className="mt-2 h-1.5 w-full rounded-full bg-gray-200" />
                            <div className="mt-2 h-1.5 w-3/4 rounded-full bg-gray-200" />
                          </div>
                        ))}
                        <p className="mt-5 text-[10px] font-bold">Education</p>
                        <p className="mt-2 text-[10px] font-semibold">Bachelor of Design</p>
                        <p className="text-[8px] text-[#71717A]">University, 2017 - 2021</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ex-float absolute -right-2 top-20 flex items-center gap-2 rounded-2xl border border-black/10 bg-white p-3 shadow-xl sm:-right-7" style={delay(-2)}>
                  <Download size={20} />
                  <div>
                    <p className="text-[11px] font-bold">PDF Ready</p>
                    <p className="text-[9px] text-[#71717A]">Download your CV</p>
                  </div>
                </div>
                <div className="ex-float absolute -bottom-6 -left-2 flex items-center gap-3 rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-xl sm:-left-8" style={delay(-4)}>
                  <CheckCircle2 size={22} />
                  <div>
                    <p className="text-[11px] font-bold">Professional CV</p>
                    <p className="text-[9px] text-[#71717A]">Ready to share</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto grid max-w-7xl gap-4 px-5 pt-16 sm:grid-cols-2 sm:px-8 md:grid-cols-6 lg:px-10">
        {features.map(({ icon: Icon, title, text, span }, i) => {
          const dark = i === 0 || i === 3;
          return (
          <div key={title} className={`rv ${span}`} style={delay(i * 0.08)}>
            <div className={`flex h-full min-h-[170px] flex-col justify-between gap-8 rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/15 ${dark ? "border-[#0B0B0C] bg-[#0B0B0C] text-white" : "border-[#0B0B0C]/10 bg-white"}`}>
              <Icon size={30} />
              <div>
                <p className="text-lg font-bold">{title}</p>
                <p className={`mt-1 text-sm ${dark ? "text-white/70" : "text-[#5C5C63]"}`}>{text}</p>
              </div>
            </div>
          </div>
          );
        })}
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
        <div className="rv max-w-2xl">
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            From your experience to your next opportunity.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#5C5C63]">
            Create a CV that reflects your strengths in just a few simple steps.
          </p>
        </div>

        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="rv rounded-3xl border border-[#0B0B0C]/10 border-t-4 border-t-[#0B0B0C] bg-white p-7 shadow-xl shadow-black/5" style={delay(i * 0.12)}>
              <div className="flex items-center justify-between">
                <Icon size={28} />
                <span className="text-sm font-bold">Step {i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#5C5C63]">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Bottom CTA */}
      <section className="px-5 pb-20 sm:px-8 lg:px-10">
        <div className="rv relative isolate mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#000] px-7 pb-44 pt-16 text-center text-white">
          <img src={POSTER} alt="" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-3/4 w-full object-cover object-bottom opacity-70 invert" />
          <ShieldCheck size={34} className="mx-auto" />
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Your skills deserve to be seen.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/80">
            Start building your professional story with EXEDU. Create a CV that
            helps you move towards your next career opportunity.
          </p>
          <Link to="/register" className="ex-btn group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold !text-[#0B0B0C]">
            Get started today
            <ArrowRight size={17} className="transition group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#0B0B0C]/10 bg-white px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link to="/">
            <img src={exeduLogo} alt="EXEDU" className="h-10 w-auto object-contain" />
          </Link>
          <p className="text-center text-xs text-[#5C5C63]">
            © {new Date().getFullYear()} EXEDU. Build your career story.
          </p>
          <div className="flex items-center gap-5 text-xs font-semibold">
            <Link to="/login" className="text-[#5C5C63] transition hover:text-[#0B0B0C]">Sign in</Link>
            <Link to="/register" className="text-[#0B0B0C]">Create account</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}