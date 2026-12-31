import { useEffect, useState } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Eye, EyeOff, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import exeduLogo from "../assets/exedu-logo.png";

export const primaryButton =
  "group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7541FF] via-[#9630FF] to-[#C11AFF] py-4 text-sm font-bold text-white shadow-lg shadow-[#9630FF]/30 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7541FF] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&display=swap');
.au{font-family:'Sora',ui-sans-serif,system-ui,sans-serif}
.au-in{animation:auIn .8s cubic-bezier(.2,.7,.2,1) both}
.au-blob{animation:auDrift 12s ease-in-out infinite alternate}
.au-float{animation:auFloat 6s ease-in-out infinite}
@keyframes auIn{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes auDrift{to{transform:translate(50px,40px) scale(1.15)}}
@keyframes auFloat{50%{transform:translateY(-10px)}}
@media (prefers-reduced-motion:reduce){.au *{animation:none!important;transition:none!important}}`;

type ShellProps = {
  title: ReactNode;
  text: string;
  points: string[];
  note: string;
  linkLogo?: boolean;
  children: ReactNode;
};

export default function AuthShell({ title, text, points, note, linkLogo, children }: ShellProps) {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => setShowVideo(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const logo = (size: string) => {
    const image = <img src={exeduLogo} alt="EXEDU Hybrid Ai Education" className={`${size} w-auto`} />;
    return linkLogo ? <Link to="/" className="inline-block">{image}</Link> : image;
  };

  return (
    <main className="au grid min-h-screen bg-[#F8F6FC] text-[#21152F] lg:grid-cols-2">
      <style>{css}</style>

      <section className="relative isolate hidden overflow-hidden rounded-r-[36px] bg-[#21152F] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
        {showVideo && (
          <video className="absolute inset-0 -z-10 h-full w-full object-cover" src="/videos/exedu-hero.mp4" autoPlay loop muted playsInline preload="metadata" aria-hidden="true" />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#120a1c] via-[#21152F]/65 to-[#21152F]/85" />

        <div>{logo("h-16")}</div>

        <div className="au-in my-12 max-w-lg">
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight xl:text-5xl">{title}</h2>
          <p className="mt-6 text-sm leading-8 text-white/80">{text}</p>
          <ul className="mt-10 space-y-3">
            {points.map((point, i) => (
              <li key={point} className="au-float flex w-fit items-center gap-3 rounded-full border border-white/15 bg-white/10 py-3 pl-4 pr-6 text-sm backdrop-blur-md" style={{ animationDelay: `${-i * 2}s` }}>
                <CheckCircle2 size={18} className="shrink-0 text-[#d58cff]" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between border-t border-white/15 pt-6 text-xs text-white/70">
          <span>© {new Date().getFullYear()} EXEDU</span>
          <span className="flex items-center gap-2"><ShieldCheck size={15} />{note}</span>
        </div>
      </section>

      <section className="relative flex items-center justify-center overflow-hidden px-4 py-10 sm:px-10">
        <div className="au-blob pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#9630FF]/15 blur-3xl" />
        <div className="au-blob pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#C11AFF]/10 blur-3xl" />
        <div className="au-in relative w-full max-w-md">
          <div className="mb-8 text-center lg:hidden">{logo("h-14")}</div>
          <div className="rounded-[32px] border border-white bg-white/85 p-6 shadow-2xl shadow-[#9630FF]/15 backdrop-blur-xl sm:p-9">
            {children}
          </div>
        </div>
      </section>
    </main>
  );
}

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  icon: LucideIcon;
  toggle?: { visible: boolean; onToggle: () => void; name: string };
};

export function Field({ id, label, icon: Icon, toggle, ...input }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">{label}</label>
      <div className="group relative">
        <Icon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#939597] transition group-focus-within:text-[#7541FF]" />
        <input
          id={id}
          required
          {...input}
          className={`w-full rounded-2xl border border-[#9630FF]/15 bg-[#F8F6FC] py-3.5 pl-11 text-sm outline-none transition placeholder:text-[#939597] hover:border-[#9630FF]/40 focus:border-[#7541FF] focus:bg-white focus:ring-4 focus:ring-[#9630FF]/15 ${toggle ? "pr-12" : "pr-4"}`}
        />
        {toggle && (
          <button
            type="button"
            onClick={toggle.onToggle}
            aria-label={`${toggle.visible ? "Hide" : "Show"} ${toggle.name}`}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#939597] transition hover:text-[#7541FF]"
          >
            {toggle.visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
}