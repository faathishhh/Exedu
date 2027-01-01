import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, LoaderCircle, LockKeyhole, Mail, ShieldCheck } from "lucide-react";

import { useAuth } from "../features/auth/hooks/useAuth";
import AuthShell, { Field, primaryButton } from "./AuthShell";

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
    <AuthShell
      linkLogo
      title={<>Every great career deserves a <span className="text-[#C8AD7F]">great first impression.</span></>}
      text="Build your professional story, showcase your strengths, and create a CV that helps you move towards your next opportunity."
      points={[
        "Create professional CVs with modern templates",
        "Keep your career information organized",
        "Download and share your CV with confidence",
      ]}
      note="Your career, your story."
    >
      <h1 className="text-3xl font-extrabold tracking-tight text-[#0B0B0C]">Welcome back</h1>
      <p className="mt-3 text-sm leading-6 text-[#5F5E5A]">
        Sign in to continue building your professional CV.
      </p>

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <Field
          id="login-email"
          label="Email address"
          icon={Mail}
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setError("");
          }}
          placeholder="you@example.com"
          autoComplete="email"
        />
        <Field
          id="login-password"
          label="Password"
          icon={LockKeyhole}
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            setError("");
          }}
          placeholder="Enter your password"
          autoComplete="current-password"
          toggle={{
            visible: showPassword,
            onToggle: () => setShowPassword((previous) => !previous),
            name: "password",
          }}
        />

        {error && (
          <div role="alert" className="flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
            <ShieldCheck size={18} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <button type="submit" disabled={isSubmitting} className={primaryButton}>
          {isSubmitting ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              Sign in to your account
              <ArrowRight size={17} className="transition group-hover:translate-x-1" />
            </>
          )}
        </button>
      </form>

      <div className="mt-6 border-t border-[#E7E4DD] pt-5 text-center">
        <p className="text-sm text-[#5F5E5A]">Don't have an account?</p>
        <Link to="/register" className="mt-2 inline-flex items-center gap-1 text-sm font-bold !text-[#806635] hover:!text-[#0B0B0C]">
          Create your free account
          <ArrowRight size={15} />
        </Link>
      </div>
    </AuthShell>
  );
}