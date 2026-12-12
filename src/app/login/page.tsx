"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/client";

export default function LoginPage() {
  const router = useRouter();

  const [role, setRole] = useState<"student" | "recruiter">("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ role, email, password }),
      });

      router.push(`/${role}/dashboard`);
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--background)] p-4 md:p-8">
      <div className="grid min-h-[650px] w-full max-w-6xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl shadow-black/40 md:grid-cols-2">

        {/* LEFT PANEL */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[var(--surface-secondary)] via-[var(--surface)] to-[var(--surface-hover)] p-12 text-[var(--foreground)] md:flex">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[var(--primary)]/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-[var(--accent)]/10 blur-3xl" />

          <div className="relative z-10">
            <h1 className="text-3xl font-bold tracking-tight">
              TalentMatch<span className="text-[var(--accent)]">.</span>
            </h1>
            <p className="mt-2 text-sm tm-muted">
              Where talent meets opportunity.
            </p>
          </div>

          <div className="relative z-10 max-w-md">
            <div className="mb-6 inline-flex rounded-full border border-[var(--primary)]/20 bg-[var(--primary)]/10 px-4 py-2 text-sm text-[var(--accent)]">
              Your career starts here
            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight">
              Find the right opportunity.
              <span className="text-[var(--accent)]"> Build your future.</span>
            </h2>

            <p className="mt-6 leading-7 tm-muted">
              Connect students with opportunities that match their skills,
              interests and ambitions. Discover better matches with TalentMatch.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[var(--border)] bg-white/[0.04] p-5">
                <p className="text-2xl font-bold text-[var(--foreground)]">Smart</p>
                <p className="mt-1 text-sm tm-muted">
                  Skill-based matching
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-white/[0.04] p-5">
                <p className="text-2xl font-bold text-[var(--foreground)]">Seamless</p>
                <p className="mt-1 text-sm tm-muted">
                  Career discovery
                </p>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-xs tm-muted">
            © 2026 TalentMatch. All rights reserved.
          </p>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex flex-col justify-center bg-[var(--surface)] px-6 py-12 sm:px-12 lg:px-16">
          <div className="mb-10 md:hidden">
            <h1 className="text-3xl font-bold text-[var(--foreground)]">
              TalentMatch<span className="text-[var(--accent)]">.</span>
            </h1>
          </div>

          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
              Welcome back
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Sign in to your account
            </h2>

            <p className="mt-3 text-sm tm-muted">
              Enter your details to access your dashboard.
            </p>
          </div>

          <form onSubmit={submit} className="space-y-6">
            {/* ROLE SELECTOR */}
            <div>
              <label className="mb-3 block text-sm font-semibold text-[var(--foreground)]">
                I am signing in as
              </label>

              <div className="grid grid-cols-2 gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] p-1.5">
                {(["student", "recruiter"] as const).map((r) => (
                  <button
                    type="button"
                    key={r}
                    onClick={() => setRole(r)}
                    className={`rounded-lg py-3 text-sm font-semibold capitalize transition-all ${
                      role === r
                        ? "bg-[var(--primary)] text-white shadow-lg"
                        : "text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label htmlFor="email" className="label">
                Email address
              </label>

              <input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label htmlFor="password" className="label">
                Password
              </label>

              <input
                id="password"
                type="password"
                required
                placeholder="Enter your password"
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <p className="rounded-lg border border-[var(--danger)]/20 bg-[var(--danger)]/10 p-3 text-sm text-[var(--danger)]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="tm-btn w-full py-3.5"
            >
              {busy ? "Signing in..." : "Sign in to TalentMatch →"}
            </button>
          </form>

          <div className="mt-8 border-t border-[var(--border)] pt-6 text-center">
            <p className="text-sm tm-muted">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-[var(--accent)] hover:opacity-80"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}