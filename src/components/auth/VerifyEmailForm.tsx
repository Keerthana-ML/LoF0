"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, RefreshCw } from "lucide-react";
import { verifyEmailSchema } from "@/lib/validation/auth";

const emptySubscribe = () => () => {};

export function VerifyEmailForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") ?? "";

  const [email, setEmail] = useState(initialEmail);
  const [code, setCode] = useState("");
  const [overrideDevCode, setOverrideDevCode] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(initialEmail ? 60 : 0);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const normalizedKeyEmail = (email || initialEmail).trim().toLowerCase();
  const storedDevCode = useSyncExternalStore(
    emptySubscribe,
    () =>
      process.env.NODE_ENV === "development" && normalizedKeyEmail
        ? sessionStorage.getItem(`clf_dev_otp:${normalizedKeyEmail}`)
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

    const parsed = verifyEmailSchema.safeParse({ email, code });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Enter your email and 6-digit code.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        redirectTo?: string;
      };

      if (!res.ok) {
        setError(data.error || "Verification failed.");
        return;
      }

      if (process.env.NODE_ENV === "development") {
        sessionStorage.removeItem(`clf_dev_otp:${parsed.data.email}`);
      }

      setSuccessMsg("Email verified! Taking you to your dashboard...");
      window.dispatchEvent(new Event("clf-auth-change"));
      router.push(data.redirectTo || "/dashboard");
      router.refresh();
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
        body: JSON.stringify({ email: normalized, purpose: "EMAIL_VERIFICATION" }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        cooldownSeconds?: number;
        retryAfterSeconds?: number;
        devCode?: string;
        message?: string;
      };

      if (!res.ok) {
        setError(data.error || "Could not resend code.");
        if (data.retryAfterSeconds) setCooldown(data.retryAfterSeconds);
        return;
      }

      setCooldown(data.cooldownSeconds ?? 60);
      setSuccessMsg(data.message || "A new 6-digit code was sent.");

      if (process.env.NODE_ENV === "development" && data.devCode) {
        sessionStorage.setItem(`clf_dev_otp:${normalized}`, data.devCode);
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
        <label htmlFor="verify-email-input" className="block text-sm font-semibold text-ink">
          College email
        </label>
        <input
          id="verify-email-input"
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
        <label htmlFor="verify-code-input" className="block text-sm font-semibold text-ink">
          6-digit verification code
        </label>
        <input
          id="verify-code-input"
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
        <p className="mt-1 text-xs text-ink-muted">Expires in 10 minutes (max 5 attempts).</p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="clay-button-primary w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.98] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{loading ? "Verifying..." : "Verify Email"}</span>
      </button>

      <div className="text-center">
        <button
          type="button"
          onClick={handleResend}
          disabled={resending || cooldown > 0}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline disabled:text-ink-muted disabled:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${resending ? "animate-spin" : ""}`} aria-hidden="true" />
          <span>
            {resending
              ? "Sending..."
              : cooldown > 0
              ? `Resend code in ${cooldown}s`
              : "Resend verification code"}
          </span>
        </button>
      </div>
    </form>
  );
}
