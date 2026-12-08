"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import {
  emailMatchesDomain,
  getPasswordStrength,
  registerSchema,
} from "@/lib/validation/auth";

interface RegisterFormProps {
  collegeName: string;
  allowedDomain: string;
}

export function RegisterForm({ collegeName, allowedDomain }: RegisterFormProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const strength = getPasswordStrength(password);
  const strengthColors = [
    "bg-border-soft",
    "bg-secondary",
    "bg-sunny",
    "bg-primary",
    "bg-accent",
  ] as const;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = registerSchema.safeParse({ fullName, email, password, phone });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Please check your details.");
      return;
    }

    if (!emailMatchesDomain(parsed.data.email, allowedDomain)) {
      setError(`Please use your ${collegeName} email ending in @${allowedDomain}.`);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        email?: string;
        devCode?: string;
        error?: string;
      };

      if (!res.ok) {
        setError(data.error || "Could not create account.");
        return;
      }

      if (process.env.NODE_ENV === "development" && data.devCode && data.email) {
        sessionStorage.setItem(`clf_dev_otp:${data.email}`, data.devCode);
      }

      router.push(`/verify-email?email=${encodeURIComponent(data.email || parsed.data.email)}`);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {error && (
        <div
          role="alert"
          className="rounded-2xl bg-secondary-soft border border-secondary/30 px-4 py-3 text-sm font-medium text-secondary-dark"
        >
          {error}
        </div>
      )}

      <div>
        <label htmlFor="register-full-name" className="block text-sm font-semibold text-ink">
          Full name <span className="font-normal text-ink-muted">(optional)</span>
        </label>
        <input
          id="register-full-name"
          name="fullName"
          type="text"
          autoComplete="name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="e.g. Ananya Rao"
          className="mt-1.5 w-full rounded-2xl border border-border-soft bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
        />
      </div>

      <div>
        <label htmlFor="register-email" className="block text-sm font-semibold text-ink">
          College email <span className="text-secondary">*</span>
        </label>
        <input
          id="register-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={`you@${allowedDomain}`}
          className="mt-1.5 w-full rounded-2xl border border-border-soft bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
        />
        <p className="mt-1 text-xs text-ink-muted">
          Must end with <span className="font-semibold">@{allowedDomain}</span>
        </p>
      </div>

      <div>
        <label htmlFor="register-password" className="block text-sm font-semibold text-ink">
          Password <span className="text-secondary">*</span>
        </label>
        <div className="relative mt-1.5">
          <input
            id="register-password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 8 characters"
            className="w-full rounded-2xl border border-border-soft bg-canvas pl-4 pr-11 py-3 text-sm text-ink placeholder:text-ink-muted/65 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-xl p-1.5 text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-primary"
          >
            {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>

        {/* Strength indicator */}
        <div className="mt-2" aria-live="polite">
          <div className="grid grid-cols-4 gap-1.5">
            {[1, 2, 3, 4].map((bar) => (
              <span
                key={bar}
                className={`h-1.5 rounded-full transition-colors ${
                  strength.score >= bar ? strengthColors[strength.score] : "bg-border-soft"
                }`}
              />
            ))}
          </div>
          <p className="mt-1 text-xs text-ink-muted">{strength.label}</p>
        </div>
      </div>

      <div>
        <label htmlFor="register-phone" className="block text-sm font-semibold text-ink">
          Phone number <span className="font-normal text-ink-muted">(optional)</span>
        </label>
        <input
          id="register-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Optional"
          className="mt-1.5 w-full rounded-2xl border border-border-soft bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
        />
        <p className="mt-1 text-xs text-ink-muted">Optional and never public.</p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="clay-button-primary w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.98] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{loading ? "Creating account..." : "Create Student Account"}</span>
      </button>

      <p className="text-center text-sm text-ink-muted">
        Already verified?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Log in
        </Link>
      </p>
    </form>
  );
}
