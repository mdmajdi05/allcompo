"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface SeoLoginGateProps {
  authConfigured: boolean;
}

export function SeoLoginGate({ authConfigured }: SeoLoginGateProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/seo-auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok) {
        setError(data.error ?? "Authentication failed.");
        setLoading(false);
        return;
      }

      router.refresh();
    } catch {
      setError("Network error while verifying credentials.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#f8fafc] px-4 py-16">
      <div className="w-full max-w-md rounded-lg border border-[#cbd5e1] bg-white p-7 shadow-xs">
        <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.18em] text-[#1d4ed8] uppercase">
              Restricted Access
            </p>
            <h1 className="mt-1 text-xl font-bold text-[#0b2545]">SEO Details Login</h1>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-md border border-[#e2e8f0] bg-[#f8fafc] text-[#0b2545]">
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <rect width="14" height="10" x="5" y="11" rx="2" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
          </span>
        </div>

        <p className="mt-4 text-xs leading-5 text-[#475569]">
          Enter your authorized email and password configured in{" "}
          <code className="font-mono text-[#0b2545]">.env.local</code> to access the read-only SEO
          audit dashboard.
        </p>

        {!authConfigured ? (
          <div className="mt-4 rounded-md border border-[#fde68a] bg-[#fffbeb] p-3.5 text-xs text-[#92400e]">
            <strong>Setup required:</strong> Add{" "}
            <code className="font-mono">SEO_DASHBOARD_EMAIL</code> and{" "}
            <code className="font-mono">SEO_DASHBOARD_PASSWORD</code> to your environment file and
            restart the server.
          </div>
        ) : null}

        {error ? (
          <div
            role="alert"
            className="mt-4 rounded-md border border-[#fecaca] bg-[#fef2f2] px-3.5 py-2.5 text-xs font-medium text-[#b91c1c]"
          >
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="seo-login-email" className="block text-xs font-semibold text-[#334155]">
              Email Address
            </label>
            <input
              id="seo-login-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@allcompo.com"
              className="mt-1.5 h-10 w-full rounded-md border border-[#cbd5e1] bg-[#f8fafc] px-3.5 text-xs text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#1d4ed8] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="seo-login-password"
              className="block text-xs font-semibold text-[#334155]"
            >
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="seo-login-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="h-10 w-full rounded-md border border-[#cbd5e1] bg-[#f8fafc] pr-14 pl-3.5 text-xs text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#1d4ed8] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[11px] font-semibold text-[#64748b] hover:text-[#0b2545]"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !authConfigured}
            className="h-10 w-full rounded-md bg-[#1d4ed8] text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#1e40af] disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Unlock SEO Details →"}
          </button>
        </form>

        <div className="mt-5 border-t border-[#f1f5f9] pt-4 text-center">
          <Link href="/" className="text-xs font-semibold text-[#1d4ed8] hover:underline">
            ← Return to AllCompo Home
          </Link>
        </div>
      </div>
    </div>
  );
}
