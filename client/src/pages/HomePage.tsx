import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import {
  ArrowRight, CheckCircle2, ChevronRight, Download, FileText,
  Globe, LayoutTemplate, ShieldCheck, Sparkles, Zap,
} from "lucide-react";

import { useAuth } from "../features/auth/hooks/useAuth";
import exeduLogo from "../assets/exedu-logo.png";

const grad = "bg-gradient-to-r from-[#7541FF] via-[#9630FF] to-[#C11AFF]";
const primary = `ex-btn group inline-flex items-center justify-center gap-2 rounded-full ${grad} font-bold text-white shadow-lg shadow-[#9630FF]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C11AFF]`;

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
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&display=swap');
.ex{font-family:'Sora',ui-sans-serif,system-ui,sans-serif}
.ex-in{animation:exIn .9s cubic-bezier(.2,.7,.2,1) both;animation-delay:var(--d,0s)}
.ex-float{animation:exFloat 6s ease-in-out infinite;animation-delay:var(--d,0s)}
.ex-blob{animation:exDrift 14s ease-in-out infinite alternate}
.ex-dot{animation:exRise var(--t) linear infinite;animation-delay:var(--d)}
.ex-shine{background-size:220% auto;animation:exShine 6s linear infinite}
.ex-write>*{animation:exWrite 9s ease both infinite}
.ex-write>:nth-child(2){animation-delay:0.3s}
.ex-write>:nth-child(3){animation-delay:0.6s}
.ex-write>:nth-child(4){animation-delay:0.9s}
.ex-write>:nth-child(5){animation-delay:1.2s}
.ex-write>:nth-child(6){animation-delay:1.5s}
.ex-write>:nth-child(7){animation-delay:1.8s}
.ex-write>:nth-child(8){animation-delay:2.1s}
.ex-write>:nth-child(9){animation-delay:2.4s}
.ex-write>:nth-child(10){animation-delay:2.7s}
.ex-write>:nth-child(11){animation-delay:3.0s}
.ex-write>:nth-child(12){animation-delay:3.3s}
@keyframes exWrite{0%{opacity:0;transform:translateX(-10px)}8%,90%{opacity:1;transform:none}100%{opacity:0}}
.ex-scan{animation:exScan 5s ease-in-out infinite}
.ex-bar{transform-origin:left;animation:exBar 3.5s ease-in-out infinite alternate}
.ex-tilt{transform:perspective(1100px) rotateX(var(--rx,2deg)) rotateY(var(--ry,-6deg));transition:transform .35s ease-out}
.ex-btn{transition:transform .25s,box-shadow .25s,filter .25s}
.ex-btn:hover{transform:translateY(-3px);filter:brightness(1.1)}
.rv{opacity:0;transform:translateY(32px);transition:opacity .8s,transform .8s;transition-delay:var(--d,0s)}
.rv.show{opacity:1;transform:none}
@keyframes exIn{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
@keyframes exFloat{50%{transform:translateY(-12px)}}
@keyframes exDrift{to{transform:translate(60px,40px) scale(1.15)}}
@keyframes exRise{from{transform:translateY(0);opacity:0}20%{opacity:.9}to{transform:translateY(-220px);opacity:0}}
@keyframes exShine{to{background-position:220% center}}
@keyframes exScan{0%{top:-20%}70%,100%{top:110%}}
@keyframes exBar{from{transform:scaleX(.65)}}
@media (prefers-reduced-motion:reduce){
  .ex *{animation:none!important;transition:none!important}
  .rv{opacity:1;transform:none}
  .ex-tilt{transform:none}
  .ex-scan{display:none}
}`;

function HeroVideo() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  if (!enabled) return null;

  return (
    <video
      className="absolute inset-0 h-full w-full object-cover"
      src="/videos/exedu-hero.mp4"
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      aria-hidden="true"
    />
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
      <div className="flex min-h-screen items-center justify-center bg-[#F8F6FC]">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#7541FF]/10">
            <FileText size={23} className="animate-pulse text-[#7541FF]" />
          </div>
          <p className="mt-4 text-sm font-semibold text-[#939597]">Loading EXEDU...</p>
        </div>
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
    e.currentTarget.style.setProperty("--ry", `${x * 14}deg`);
    e.currentTarget.style.setProperty("--rx", `${-y * 10}deg`);
  };

  const untilt = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty("--rx");
    e.currentTarget.style.removeProperty("--ry");
  };

  const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

  return (
    <main ref={pageRef} className="ex min-h-screen overflow-hidden bg-[#F8F6FC] text-[#21152F]">
      <style>{css}</style>

      {/* Hero */}
      <section className="relative isolate overflow-hidden rounded-b-[36px] bg-[#21152F] text-white">
        <HeroVideo />
        <div className="absolute inset-0 bg-gradient-to-r from-[#21152F]/90 via-[#21152F]/60 to-[#21152F]/20" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#120a1c] to-transparent" />
        <div className="ex-blob pointer-events-none absolute -right-32 -top-24 h-[520px] w-[520px] rounded-full bg-[#C11AFF]/20 blur-3xl" />
        <div className="ex-blob pointer-events-none absolute -left-40 top-64 h-[460px] w-[460px] rounded-full bg-[#7541FF]/20 blur-3xl" />
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            className="ex-dot pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-[#9630FF]/60"
            style={{
              left: `${(i * 37) % 100}%`,
              bottom: `${(i * 23) % 60}%`,
              "--t": `${7 + (i % 5)}s`,
              "--d": `${-i * 0.7}s`,
            } as CSSProperties}
          />
        ))}

        <header className="relative z-20">
          <div className="mx-auto flex h-24 max-w-7xl items-center justify-between gap-2 px-5 sm:px-8 lg:px-10">
            <Link to="/" className="shrink-0">
              <img src={exeduLogo} alt="EXEDU Hybrid Ai Education" className="h-9 w-auto sm:h-14" />
            </Link>
            <nav className="flex items-center gap-1 sm:gap-3">
              <Link to="/login" className="rounded-full px-2 py-2.5 text-xs font-semibold hover:text-[#7541FF] sm:px-4 sm:text-sm">
                Sign in
              </Link>
              <Link to="/register" className={`${primary} px-4 py-2.5 text-xs sm:px-6 sm:text-sm`}>
                Get started
                <ArrowRight size={15} className="hidden sm:block" />
              </Link>
            </nav>
          </div>
        </header>

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 pb-28 pt-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:pt-20">
          <div className="max-w-2xl">
            <div className="ex-in mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-[#e6ccff] backdrop-blur">
              <Sparkles size={14} />
              Your career, presented better
              <ChevronRight size={14} />
            </div>

            <h1 className="text-[40px] font-extrabold leading-[1.12] tracking-[-0.04em] sm:text-5xl lg:text-[62px]">
              <span className="ex-in block" style={delay(0.12)}>Your next opportunity</span>
              <span className="ex-in block" style={delay(0.24)}>starts with a</span>
              <span className="ex-in block" style={delay(0.36)}>
                <span className="ex-shine bg-gradient-to-r from-[#a98bff] via-[#ee9cff] to-[#a98bff] bg-clip-text text-transparent">
                  better CV.
                </span>
              </span>
            </h1>

            <p className="ex-in mt-7 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8" style={delay(0.5)}>
              Create a professional CV that tells your story. Choose a design, add
              your experience, showcase your skills, and share your profile with confidence.
            </p>

            <div className="ex-in mt-9 flex flex-col gap-3 sm:flex-row" style={delay(0.64)}>
              <Link to="/register" className={`${primary} px-7 py-4 text-sm`}>
                Create your CV for free
                <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </Link>
              <Link to="/login" className="ex-btn inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold hover:bg-white/20">
                Sign in to EXEDU
              </Link>
            </div>

            <div className="ex-in mt-8 flex flex-wrap gap-x-6 gap-y-3" style={delay(0.78)}>
              {["Easy to build", "Professional designs", "Download as PDF"].map((item) => (
                <span key={item} className="flex items-center gap-2 text-xs text-white/75">
                  <CheckCircle2 size={15} className="text-[#9630FF]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* CV preview */}
          <div className="ex-in mx-auto w-full max-w-[470px]" style={delay(0.4)}>
            <div className="ex-float">
              <div
                onPointerMove={tilt}
                onPointerLeave={untilt}
                className="ex-tilt relative rounded-[28px] border border-white/25 bg-white/10 p-3 shadow-[0_40px_90px_-25px_#9630FF80] backdrop-blur-xl sm:p-4"
              >
                <div className="flex items-center justify-between px-1 pb-3">
                  <p className="flex items-center gap-2 text-xs font-bold">
                    <FileText size={16} /> EXEDU Builder
                  </p>
                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-[10px] font-bold text-emerald-300">
                    Live preview
                  </span>
                </div>

                <div className="relative grid min-h-[370px] grid-cols-[0.8fr_1.2fr] overflow-hidden rounded-2xl bg-white text-[#21152F]">
                  <div className="ex-scan pointer-events-none absolute left-0 h-16 w-full bg-gradient-to-b from-transparent via-[#9630FF]/15 to-transparent" />
                  <div className="bg-[#21152F] p-4 text-white">
                    <div className="ex-write">
                    <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${grad} text-xl font-extrabold`}>
                      JD
                    </div>
                    <p className="mt-4 text-center text-xs font-bold">John Doe</p>
                    <p className="mt-1 text-center text-[9px] text-[#d9b8ff]">UI/UX Designer</p>
                    <p className="mt-7 border-b border-white/20 pb-2 text-[10px] font-bold">Contact</p>
                    {["w-full", "w-4/5", "w-3/4"].map((w) => (
                      <div key={w} className={`mt-2 h-1.5 rounded-full bg-white/25 ${w}`} />
                    ))}
                    <p className="mt-7 border-b border-white/20 pb-2 text-[10px] font-bold">Skills</p>
                    {["UI Design", "Figma", "Prototyping", "Research"].map((skill, i) => (
                      <div key={skill} className="mt-3">
                        <p className="mb-1 text-[9px] text-white/80">{skill}</p>
                        <div className={`ex-bar h-1 w-4/5 rounded-full ${grad}`} style={{ animationDelay: `${i * 0.3}s` }} />
                      </div>
                    ))}
                    </div>
                  </div>

                  <div className="ex-write p-4 sm:p-5">
                    <p className="text-lg font-extrabold">John Doe</p>
                    <p className="text-[10px] font-semibold text-[#7541FF]">Creative Professional</p>
                    <div className={`mt-3 h-1 w-12 rounded-full ${grad}`} />
                    <p className="mt-5 text-[10px] font-bold">Profile</p>
                    {["w-full", "w-full", "w-4/5"].map((w, i) => (
                      <div key={i} className={`mt-2 h-1.5 rounded-full bg-gray-200 ${w}`} />
                    ))}
                    <p className="mt-5 text-[10px] font-bold">Experience</p>
                    {[
                      ["Senior Designer", "Creative Studio, 2023 - Present"],
                      ["Junior Designer", "Design Agency, 2021 - 2023"],
                    ].map(([role, place]) => (
                      <div key={role} className="mt-3 border-l-2 border-[#9630FF]/30 pl-3">
                        <p className="text-[10px] font-bold">{role}</p>
                        <p className="text-[8px] text-[#7541FF]">{place}</p>
                        <div className="mt-2 h-1.5 w-full rounded-full bg-gray-200" />
                        <div className="mt-2 h-1.5 w-3/4 rounded-full bg-gray-200" />
                      </div>
                    ))}
                    <p className="mt-5 text-[10px] font-bold">Education</p>
                    <p className="mt-2 text-[10px] font-semibold">Bachelor of Design</p>
                    <p className="text-[8px] text-[#939597]">University, 2017 - 2021</p>
                  </div>
                </div>

                <div className="ex-float absolute -right-2 top-20 flex items-center gap-2 rounded-2xl bg-white p-3 text-[#21152F] shadow-xl sm:-right-7" style={delay(-2)}>
                  <Download size={20} className="text-[#C11AFF]" />
                  <div>
                    <p className="text-[11px] font-bold">PDF Ready</p>
                    <p className="text-[9px] text-[#939597]">Download your CV</p>
                  </div>
                </div>

                <div className="ex-float absolute -bottom-6 -left-2 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-[#21152F] shadow-xl sm:-left-8" style={delay(-4)}>
                  <CheckCircle2 size={22} className="text-emerald-500" />
                  <div>
                    <p className="text-[11px] font-bold">Professional CV</p>
                    <p className="text-[9px] text-[#939597]">Ready to share</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature bento */}
      <section className="mx-auto grid max-w-7xl gap-4 px-5 pt-16 sm:grid-cols-2 sm:px-8 md:grid-cols-6 lg:px-10">
        {features.map(({ icon: Icon, title, text, span }, i) => (
          <div key={title} className={`rv ${span}`} style={delay(i * 0.1)}>
            <div className="group flex h-full items-center gap-4 rounded-3xl border border-[#9630FF]/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#9630FF]/20">
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white transition group-hover:rotate-6 group-hover:scale-110 ${grad}`}>
                <Icon size={21} />
              </div>
              <div>
                <p className="text-sm font-bold">{title}</p>
                <p className="mt-1 text-xs text-[#6f6b78]">{text}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
        <div className="rv max-w-2xl">
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            From your experience to your next opportunity.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#6f6b78]">
            Create a CV that reflects your strengths in just a few simple steps.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:grid-rows-2">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className={`rv ${i === 0 ? "lg:row-span-2" : ""}`} style={delay(i * 0.15)}>
              <article className={`relative h-full overflow-hidden rounded-[28px] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#9630FF]/25 ${i === 0 ? "bg-[#21152F] text-white" : "border border-[#9630FF]/10 bg-white"}`}>
                <div className="flex items-center justify-between">
                  <Icon size={28} className="text-[#9630FF]" />
                  <span className="text-sm font-bold text-[#9630FF]">Step {i + 1}</span>
                </div>
                <h3 className="mt-6 text-xl font-bold">{title}</h3>
                <p className={`mt-3 max-w-md text-sm leading-7 ${i === 0 ? "text-white/70" : "text-[#6f6b78]"}`}>{text}</p>

                {i === 0 && (
                  <div className="mt-10 flex justify-center gap-3" aria-hidden="true">
                    {["#7541FF", "#9630FF", "#C11AFF"].map((color, n) => (
                      <div key={color} className="ex-float h-44 w-28 rounded-xl bg-white p-3 shadow-xl" style={delay(-n * 2)}>
                        <div className="h-8 rounded-md" style={{ background: color }} />
                        {[0, 1, 2, 3, 4].map((line) => (
                          <div key={line} className="mt-3 h-1.5 rounded-full bg-gray-200" />
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-5 pb-20 sm:px-8 lg:px-10">
        <div className={`rv relative mx-auto max-w-7xl overflow-hidden rounded-[36px] px-7 py-16 text-center text-white ${grad}`}>
          <div className="ex-blob absolute -right-20 -top-32 h-80 w-80 rounded-full bg-white/20 blur-3xl" />
          <div className="ex-blob absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#21152F]/60 blur-3xl" />
          <div className="relative">
            <ShieldCheck size={34} className="mx-auto" />
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Your skills deserve to be seen.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/90">
              Start building your professional story with EXEDU. Create a CV that
              helps you move towards your next career opportunity.
            </p>
            <Link to="/register" className="ex-btn group mt-8 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#7541FF] shadow-xl">
              Get started today
              <ArrowRight size={17} className="transition group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#9630FF]/10 bg-white px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link to="/">
            <img src={exeduLogo} alt="EXEDU" className="h-10 w-auto object-contain" />
          </Link>
          <p className="text-center text-xs text-[#939597]">
            © {new Date().getFullYear()} EXEDU. Build your career story.
          </p>
          <div className="flex items-center gap-5 text-xs font-semibold">
            <Link to="/login" className="text-[#6f6b78] transition hover:text-[#7541FF]">Sign in</Link>
            <Link to="/register" className="text-[#7541FF] transition hover:text-[#C11AFF]">Create account</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}