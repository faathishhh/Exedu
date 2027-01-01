import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, LockKeyhole, Mail, ShieldCheck, UserRound } from "lucide-react";

import { useAuth } from "../features/auth/hooks/useAuth";
import AuthShell, { Field, primaryButton } from "./AuthShell";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      await register({
        full_name: fullName.trim(),
        email: email.trim(),
        password,
      });

      navigate("/dashboard");
    } catch {
      setError("Registration failed. Check your details and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title={<>Create your future.<br />Build your story.</>}
      text="Create a professional CV, highlight your strengths, and make your next career opportunity count."
      points={["Professional CV templates", "Easy CV customization", "Download and share your CV"]}
      note="Build your future."
    >
      <h1 className="text-3xl font-extrabold tracking-tight text-[#0B0B0C]">Create your account</h1>
      <p className="mt-3 text-sm leading-6 text-[#5F5E5A]">
        Join EXEDU and start building your professional CV today.
      </p>

      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        <Field
          id="fullName"
          label="Full name"
          icon={UserRound}
          type="text"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            setError("");
          }}
          placeholder="Enter your full name"
          autoComplete="name"
        />
        <Field
          id="email"
          label="Email address"
          icon={Mail}
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          placeholder="you@example.com"
          autoComplete="email"
        />
        <div>
          <Field
            id="password"
            label="Password"
            icon={LockKeyhole}
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            placeholder="Minimum 8 characters"
            autoComplete="new-password"
            toggle={{
              visible: showPassword,
              onToggle: () => setShowPassword((prev) => !prev),
              name: "password",
            }}
          />
          <p className="mt-2 text-xs text-[#76746E]">Use at least 8 characters for your password.</p>
        </div>
        <Field
          id="confirmPassword"
          label="Confirm password"
          icon={LockKeyhole}
          type={showConfirmPassword ? "text" : "password"}
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            setError("");
          }}
          placeholder="Re-enter your password"
          autoComplete="new-password"
          toggle={{
            visible: showConfirmPassword,
            onToggle: () => setShowConfirmPassword((prev) => !prev),
            name: "confirm password",
          }}
        />

        {error && (
          <div role="alert" className="flex items-start gap-2 rounded-2xl border border-red-100 bg-red-50 p-3.5 text-sm text-red-600">
            <ShieldCheck size={17} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <button type="submit" disabled={isSubmitting} className={primaryButton}>
          {isSubmitting ? (
            <>
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Creating account...
            </>
          ) : (
            <>
              Create account
              <ArrowRight size={17} className="transition group-hover:translate-x-1" />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 border-t border-[#E7E4DD] pt-5 text-center text-sm text-[#5F5E5A]">
        Already have an account?{" "}
        <Link to="/login" className="font-bold !text-[#806635] hover:underline">Sign in</Link>
      </p>
    </AuthShell>
  );
}