
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  FileText,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

import { useAuth } from "../features/auth/hooks/useAuth";
import exeduLogo from "../assets/exedu-logo.png";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await login({ email, password });
      navigate("/dashboard");
    } catch {
      setError("Invalid email or password. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F8FC]">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left Branding Section */}
        <section className="relative hidden overflow-hidden bg-[#24233F] lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="relative">
            <Link to="/">
              <img
                src={exeduLogo}
                alt="EXEDU"
                className="h-14 w-auto rounded-lg bg-white p-2 object-contain"
              />
            </Link>
          </div>

          <div className="relative my-16 max-w-xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold text-violet-200">
              <Sparkles size={15} />
              YOUR CAREER STARTS HERE
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white xl:text-5xl">
              Every great career deserves a{" "}
              <span className="text-violet-300">
                great first impression.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-8 text-white/60 xl:text-base">
              Build your professional story, showcase your strengths,
              and create a CV that helps you move towards your next
              opportunity.
            </p>

            <div className="mt-10 space-y-5">
              {[
                "Create professional CVs with modern templates",
                "Keep your career information organized",
                "Download and share your CV with confidence",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm text-white/80"
                >
                  <CheckCircle2
                    size={18}
                    className="shrink-0 text-violet-300"
                  />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-between border-t border-white/10 pt-6">
            <p className="text-xs text-white/40">
              © {new Date().getFullYear()} EXEDU
            </p>

            <div className="flex items-center gap-2 text-xs text-white/50">
              <ShieldCheck size={15} />
              Your career, your story.
            </div>
          </div>
        </section>

        {/* Right Login Section */}
        <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
          <div className="w-full max-w-md">
            {/* Mobile Logo */}
            <div className="mb-10 text-center lg:hidden">
              <Link to="/">
                <img
                  src={exeduLogo}
                  alt="EXEDU"
                  className="mx-auto h-16 w-auto object-contain"
                />
              </Link>
            </div>

            <div className="mb-9">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-[#6255E7]">
                <FileText size={26} />
              </div>

              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#6255E7]">
                Welcome to EXEDU
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#17182B] sm:text-4xl">
                Welcome back
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Sign in to continue building your professional CV.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Email address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setError("");
                    }}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-11 pr-4 text-sm text-[#17182B] outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-[#6255E7] focus:ring-4 focus:ring-violet-100"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="login-password"
                    className="block text-sm font-semibold text-gray-700"
                  >
                    Password
                  </label>
                </div>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setError("");
                    }}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-11 pr-12 text-sm text-[#17182B] outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-[#6255E7] focus:ring-4 focus:ring-violet-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((previous) => !previous)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#6255E7]"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600"
                >
                  <ShieldCheck size={18} className="mt-0.5 shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#6255E7] py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-[#5144D5] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in to your account
                    <ArrowRight
                      size={17}
                      className="transition group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>

            {/* Register */}
            <div className="mt-8 rounded-xl border border-gray-100 bg-white p-5 text-center">
              <p className="text-sm text-gray-500">
                Don't have an account?
              </p>

              <Link
                to="/register"
                className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-[#6255E7] transition hover:text-[#5144D5]"
              >
                Create your free account
                <ArrowRight size={15} />
              </Link>
            </div>

            <p className="mt-8 text-center text-[11px] text-gray-400">
              Build your career story with EXEDU.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
