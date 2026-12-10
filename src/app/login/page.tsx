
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
  <main className="min-h-screen bg-[#080D18] flex items-center justify-center p-4 md:p-8">

    <div className="w-full max-w-6xl min-h-[650px] overflow-hidden rounded-3xl border border-slate-700/60 bg-[#111827] shadow-2xl shadow-black/40 grid md:grid-cols-2">

      {/* LEFT PANEL */}
      <div className="relative hidden md:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B1425] via-[#101D35] to-[#142B49] p-12 text-white">

        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative z-10">
          <h1 className="text-3xl font-bold tracking-tight">
            TalentMatch<span className="text-blue-400">.</span>
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Where talent meets opportunity.
          </p>
        </div>

        <div className="relative z-10 max-w-md">

          <div className="mb-6 inline-flex rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm text-blue-300">
            Your career starts here
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight">
            Find the right opportunity.
            <span className="text-blue-400"> Build your future.</span>
          </h2>

          <p className="mt-6 leading-7 text-slate-400">
            Connect students with opportunities that match their skills,
            interests and ambitions. Discover better matches with TalentMatch.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4">

            <div className="rounded-2xl border border-slate-700 bg-white/[0.04] p-5">
              <p className="text-2xl font-bold text-white">Smart</p>
              <p className="mt-1 text-sm text-slate-400">
                Skill-based matching
              </p>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-white/[0.04] p-5">
              <p className="text-2xl font-bold text-white">Seamless</p>
              <p className="mt-1 text-sm text-slate-400">
                Career discovery
              </p>
            </div>

          </div>
        </div>

        <p className="relative z-10 text-xs text-slate-500">
          © 2026 TalentMatch. All rights reserved.
        </p>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex flex-col justify-center bg-[#111827] px-6 py-12 sm:px-12 lg:px-16">

        <div className="mb-10 md:hidden">
          <h1 className="text-3xl font-bold text-white">
            TalentMatch<span className="text-blue-400">.</span>
          </h1>
        </div>

        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            Welcome back
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
            Sign in to your account
          </h2>

          <p className="mt-3 text-sm text-slate-400">
            Enter your details to access your dashboard.
          </p>
        </div>

        <form onSubmit={submit} className="space-y-6">

          {/* ROLE SELECTOR */}
          <div>
            <label className="mb-3 block text-sm font-semibold text-slate-300">
              I am signing in as
            </label>

            <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-700 bg-[#0B1220] p-1.5">

              {(["student", "recruiter"] as const).map((r) => (
                <button
                  type="button"
                  key={r}
                  onClick={() => setRole(r)}
                  className={`rounded-lg py-3 text-sm font-semibold capitalize transition-all ${
                    role === r
                      ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  {r}
                </button>
              ))}

            </div>
          </div>

          {/* EMAIL */}
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-300">
              Email address
            </label>

            <input
              id="email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-700 bg-[#0B1220] px-4 py-3.5 text-sm text-white placeholder:text-slate-600 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-300">
              Password
            </label>

            <input
              id="password"
              type="password"
              required
              placeholder="Enter your password"
              className="w-full rounded-xl border border-slate-700 bg-[#0B1220] px-4 py-3.5 text-sm text-white placeholder:text-slate-600 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? "Signing in..." : "Sign in to TalentMatch →"}
          </button>

        </form>

        <div className="mt-8 border-t border-slate-800 pt-6 text-center">
          <p className="text-sm text-slate-400">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-blue-400 hover:text-blue-300"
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