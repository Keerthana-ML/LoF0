"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { loginSchema } from "@/lib/validation/auth";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next");
  const safeNext = nextPath && nextPath.startsWith("/") ? nextPath : "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError("Invalid email or password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        code?: string;
        email?: string;
        devCode?: string;
        redirectTo?: string;
      };

      if (!res.ok) {
        if (data.code === "EMAIL_UNVERIFIED" && data.email) {
          if (process.env.NODE_ENV === "development" && data.devCode) {
            sessionStorage.setItem(`clf_dev_otp:${data.email}`, data.devCode);
          }
          router.push(`/verify-email?email=${encodeURIComponent(data.email)}`);
          return;
        }
        setError(data.error || "Invalid email or password.");
        return;
      }

      window.dispatchEvent(new Event("clf-auth-change"));
      router.push(data.redirectTo || safeNext);
      router.refresh();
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
        <label htmlFor="login-email" className="block text-sm font-semibold text-ink">
          College email
        </label>
        <input
          id="login-email"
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
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="login-password" className="block text-sm font-semibold text-ink">
            Password
          </label>
          <Link
            href="/forgot-password"
            className="text-xs font-semibold text-primary hover:underline rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Forgot password?
          </Link>
        </div>

        <div className="relative mt-1.5">
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Your password"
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
      </div>

      <button
        type="submit"
        disabled={loading}
        className="clay-button-primary w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.98] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{loading ? "Signing in..." : "Login"}</span>
      </button>

      <p className="text-center text-sm text-ink-muted">
        New student?{" "}
        <Link href="/register" className="font-semibold text-primary hover:underline">
          Create an account
        </Link>
      </p>
    </form>
  );
}
