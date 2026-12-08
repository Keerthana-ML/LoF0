"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Eye, EyeOff, Loader2, RefreshCw } from "lucide-react";
import { getPasswordStrength, resetPasswordSchema } from "@/lib/validation/auth";

const emptySubscribe = () => () => {};

export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") ?? "";

  const [email, setEmail] = useState(initialEmail);
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [overrideDevCode, setOverrideDevCode] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(initialEmail ? 60 : 0);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const strength = getPasswordStrength(newPassword);

  const normalizedKeyEmail = (email || initialEmail).trim().toLowerCase();
  const storedDevCode = useSyncExternalStore(
    emptySubscribe,
    () =>
      process.env.NODE_ENV === "development" && normalizedKeyEmail
        ? sessionStorage.getItem(`clf_dev_reset:${normalizedKeyEmail}`)
        : null,
    () => null
  );
  const devCode = overrideDevCode ?? storedDevCode;

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    const parsed = resetPasswordSchema.safeParse({ email, code, newPassword });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Please check your details.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };

      if (!res.ok) {
        setError(data.error || "Could not reset password.");
        return;
      }

      if (process.env.NODE_ENV === "development") {
        sessionStorage.removeItem(`clf_dev_reset:${parsed.data.email}`);
      }

      window.dispatchEvent(new Event("clf-auth-change"));
      setSuccessMsg(data.message || "Password updated! Redirecting to login...");
      window.setTimeout(() => {
        router.push("/login");
      }, 900);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError(null);
    setSuccessMsg(null);
    const normalized = email.trim().toLowerCase();
    if (!normalized) {
      setError("Enter your college email first.");
      return;
    }

    setResending(true);
    try {
      const res = await fetch("/api/auth/resend-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalized, purpose: "PASSWORD_RESET" }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        cooldownSeconds?: number;
        retryAfterSeconds?: number;
        devCode?: string;
      };

      if (!res.ok) {
        setError(data.error || "Could not resend reset code.");
        if (data.retryAfterSeconds) setCooldown(data.retryAfterSeconds);
        return;
      }

      setCooldown(data.cooldownSeconds ?? 60);
      setSuccessMsg("If eligible, a new 6-digit reset code has been sent.");

      if (process.env.NODE_ENV === "development" && data.devCode) {
        sessionStorage.setItem(`clf_dev_reset:${normalized}`, data.devCode);
        setOverrideDevCode(data.devCode);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setResending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {process.env.NODE_ENV === "development" && devCode && (
        <div
          role="status"
          className="rounded-2xl bg-sunny-soft border border-amber-300 px-4 py-3 text-sm font-semibold text-amber-900 text-center"
        >
          Dev mode: your code is <span className="font-mono tracking-widest">{devCode}</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-2xl bg-secondary-soft border border-secondary/30 px-4 py-3 text-sm font-medium text-secondary-dark"
        >
          {error}
        </div>
      )}

      {successMsg && (
        <div
          role="status"
          className="rounded-2xl bg-accent-soft border border-accent/30 px-4 py-3 text-sm font-medium text-accent-dark flex items-center gap-2"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{successMsg}</span>
        </div>
      )}

      <div>
        <label htmlFor="reset-email" className="block text-sm font-semibold text-ink">
          College email
        </label>
        <input
          id="reset-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@student.example.edu"
          className="mt-1.5 w-full rounded-2xl border border-border-soft bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
        />
      </div>

      <div>
        <label htmlFor="reset-code" className="block text-sm font-semibold text-ink">
          6-digit reset code
        </label>
        <input
          id="reset-code"
          name="code"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          required
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
          placeholder="123456"
          className="mt-1.5 w-full rounded-2xl border border-border-soft bg-canvas px-4 py-3 text-center font-mono text-lg tracking-[0.35em] text-ink placeholder:tracking-normal placeholder:font-sans placeholder:text-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
        />
      </div>

      <div>
        <label htmlFor="reset-password" className="block text-sm font-semibold text-ink">
          New password
        </label>
        <div className="relative mt-1.5">
          <input
            id="reset-password"
            name="newPassword"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="new-password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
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
        <p className="mt-1 text-xs text-ink-muted">{strength.label}</p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="clay-button-primary w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.98] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{loading ? "Updating password..." : "Reset Password"}</span>
      </button>

      <div className="flex items-center justify-between gap-2 text-xs sm:text-sm pt-1">
        <button
          type="button"
          onClick={handleResend}
          disabled={resending || cooldown > 0}
          className="inline-flex items-center gap-1 font-semibold text-primary hover:underline disabled:text-ink-muted disabled:no-underline"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${resending ? "animate-spin" : ""}`} aria-hidden="true" />
          <span>{cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}</span>
        </button>

        <Link href="/login" className="font-semibold text-ink-muted hover:text-primary">
          Back to login
        </Link>
      </div>
    </form>
  );
}
