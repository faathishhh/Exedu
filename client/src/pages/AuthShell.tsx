import type { InputHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Eye, EyeOff, type LucideIcon } from "lucide-react";

import exeduLogo from "../assets/exedu-logo.png";

const VIDEO = "/videos/exedu-hero-light.mp4";
const POSTER = "/videos/exedu-hero-light-poster.jpg";

export const primaryButton =
  "group flex w-full items-center justify-center gap-2 rounded-full bg-[#0B0B0C] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B0B0C] disabled:cursor-not-allowed disabled:opacity-60";

/* The .ax rules also recolor the headline accent and links coming from the Login and Register pages. */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&family=Sora:wght@700;800&display=swap');
.ax{font-family:'Manrope',ui-sans-serif,system-ui,sans-serif}
.ax h1,.ax h2{font-family:'Sora','Manrope',sans-serif}
.ax h2 span{display:inline-block;background:#0B0B0C;color:#fff;border-radius:14px;padding:0 12px 4px;transform:rotate(-1deg)}
.ax .ax-card a{color:#0B0B0C!important;text-decoration:underline;text-underline-offset:4px}
.ax-dots{background-image:radial-gradient(#0b0b0c24 1px,transparent 1.5px);background-size:22px 22px}
.ax-in{animation:axIn .8s cubic-bezier(.2,.7,.2,1) both;animation-delay:var(--d,0s)}
.ax-spin{animation:axSpin 7s linear infinite}
@keyframes axIn{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes axSpin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.ax *{animation:none!important;transition:none!important}}`;

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  icon: LucideIcon;
  toggle?: { visible: boolean; onToggle: () => void; name: string };
};

export function Field({ id, label, icon: Icon, toggle, ...input }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-bold text-[#0B0B0C]">{label}</label>
      <div className="flex items-center gap-3 rounded-2xl border border-[#0B0B0C]/15 bg-white px-4 transition focus-within:border-[#0B0B0C] focus-within:ring-4 focus-within:ring-black/10">
        <Icon size={17} className="shrink-0 text-[#0B0B0C]" />
        <input
          id={id}
          name={id}
          required
          {...input}
          className="min-w-0 flex-1 bg-transparent py-3.5 text-sm text-[#0B0B0C] outline-none placeholder:text-[#71717A]"
        />
        {toggle && (
          <button
            type="button"
            onClick={toggle.onToggle}
            aria-label={`${toggle.visible ? "Hide" : "Show"} ${toggle.name}`}
            className="shrink-0 rounded-lg p-1 text-[#5C5C63] hover:text-[#0B0B0C]"
          >
            {toggle.visible ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        )}
      </div>
    </div>
  );
}

type AuthShellProps = {
  title: ReactNode;
  text: string;
  points: string[];
  note: string;
  linkLogo?: boolean;
  children: ReactNode;
};

export default function AuthShell({ title, text, points, note, linkLogo, children }: AuthShellProps) {
  const logo = <img src={exeduLogo} alt="EXEDU Hybrid Ai Education" className="h-10 w-auto sm:h-12" />;

  return (
    <main className="ax grid min-h-screen bg-[#F9F9F9] text-[#0B0B0C] lg:grid-cols-2">
      <style>{css}</style>

      <section className="relative isolate flex flex-col justify-between gap-10 overflow-hidden bg-[#F9F9F9] px-6 py-8 pb-32 sm:px-10 lg:p-14">
        <video
          className="absolute inset-x-0 bottom-0 -z-10 h-1/2 w-full object-cover object-left-bottom [mask-image:linear-gradient(transparent,#000_40%)] motion-reduce:hidden"
          src={VIDEO}
          poster={POSTER}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        />

        <div>{linkLogo ? <Link to="/" className="inline-block">{logo}</Link> : logo}</div>

        <div className="ax-in max-w-lg">
          <h2 className="text-3xl font-extrabold leading-snug tracking-tight sm:text-[44px]">{title}</h2>
          <p className="mt-5 text-sm leading-7 text-[#45454B]">{text}</p>
          <ul className="mt-7 hidden space-y-3 sm:block">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-sm font-semibold">
                <CheckCircle2 size={16} className="shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <p className="hidden text-xs font-bold lg:block">{note}</p>
      </section>

      <section className="relative isolate flex items-center justify-center px-5 py-10 sm:px-10">
        <div className="ax-dots absolute inset-0 -z-10" aria-hidden="true" />
        {/* light travelling around the card, as on the home page CV */}
        <div className="ax-in relative w-full max-w-md overflow-hidden rounded-[30px] p-[2px] shadow-2xl shadow-black/15" style={{ animationDelay: ".15s" }}>
          <div className="ax-spin absolute -inset-1/2 bg-[conic-gradient(#e4e4e7_0_65%,#0B0B0C_82%,#e4e4e7_95%)]" aria-hidden="true" />
          <div className="ax-card relative rounded-[28px] bg-white p-6 sm:p-9">{children}</div>
        </div>
      </section>
    </main>
  );
}