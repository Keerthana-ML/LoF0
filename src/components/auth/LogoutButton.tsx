"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

interface LogoutButtonProps {
  className?: string;
  onLoggedOut?: () => void;
  variant?: "primary" | "secondary";
}

export function LogoutButton({
  className = "",
  onLoggedOut,
  variant = "secondary",
}: LogoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    if (loading) return;
    setLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      window.dispatchEvent(new Event("clf-auth-change"));
      onLoggedOut?.();
      router.push("/");
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  const baseStyle =
    variant === "primary"
      ? "clay-button-primary text-white"
      : "clay-button-secondary text-ink";

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      aria-label="Log out of your student account"
      className={`${baseStyle} inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold transition-transform active:scale-[0.98] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className}`}
    >
      <LogOut className="h-4 w-4" aria-hidden="true" />
      <span>{loading ? "Logging out..." : "Logout"}</span>
    </button>
  );
}
