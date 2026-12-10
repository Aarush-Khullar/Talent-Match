
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/client";

export default function RegisterPage() {
  const router = useRouter();

  const [role, setRole] = useState<"student" | "recruiter">("student");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    department: "",
    designation: "",
    companyId: "",
  });

  const [companies, setCompanies] = useState<
    { company_id: number; name: string }[]
  >([]);

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api("/api/companies").then(setCompanies).catch(() => {});
  }, []);

  const set = (k: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      await api("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({
          role,
          ...form,
          companyId: form.companyId ? Number(form.companyId) : null,
        }),
      });

      router.push(`/${role}/dashboard`);
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-slate-700 bg-[#0B1220] px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-300";

  return (
    <main className="min-h-screen bg-[#080D18] flex items-center justify-center p-4 md:p-8">

      <div className="w-full max-w-6xl min-h-[700px] overflow-hidden rounded-3xl border border-slate-700/60 bg-[#111827] shadow-2xl shadow-black/40 grid md:grid-cols-2">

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
              Join the community
            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight">
              Your next opportunity starts with
              <span className="text-blue-400"> one connection.</span>
            </h2>

            <p className="mt-6 leading-7 text-slate-400">
              Create your TalentMatch account and discover a smarter way
              to connect skills, people and opportunities.
            </p>

            <div className="mt-10 space-y-4">

              <div className="flex items-center gap-4 rounded-2xl border border-slate-700 bg-white/[0.04] p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-xl text-blue-400">
                  01
                </div>
                <div>
                  <p className="font-semibold text-white">Create your profile</p>
                  <p className="mt-1 text-sm text-slate-400">
                    Showcase your skills and experience.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-700 bg-white/[0.04] p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-xl text-blue-400">
                  02
                </div>
                <div>
                  <p className="font-semibold text-white">Find your match</p>
                  <p className="mt-1 text-sm text-slate-400">
                    Connect with relevant opportunities.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-700 bg-white/[0.04] p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-xl text-blue-400">
                  03
                </div>
                <div>
                  <p className="font-semibold text-white">Grow your career</p>
                  <p className="mt-1 text-sm text-slate-400">
                    Take the next step in your journey.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <p className="relative z-10 text-xs text-slate-500">
            © 2026 TalentMatch. All rights reserved.
          </p>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex flex-col justify-center bg-[#111827] px-6 py-10 sm:px-12 lg:px-16">

          <div className="mb-8 md:hidden">
            <h1 className="text-3xl font-bold text-white">
              TalentMatch<span className="text-blue-400">.</span>
            </h1>
          </div>

          <div className="mb-7">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Get started
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
              Create your account
            </h2>

            <p className="mt-3 text-sm text-slate-400">
              Join TalentMatch and discover new opportunities.
            </p>
          </div>

          <form onSubmit={submit} className="space-y-4">

            {/* ROLE SELECTOR */}
            <div>
              <label className={labelClass}>
                I am joining as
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

            {/* NAME */}
            <div>
              <label htmlFor="name" className={labelClass}>
                Full name
              </label>
              <input
                id="name"
                type="text"
                required
                placeholder="Enter your full name"
                className={inputClass}
                value={form.name}
                onChange={set("name")}
              />
            </div>

            {/* EMAIL */}
            <div>
              <label htmlFor="email" className={labelClass}>
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                className={inputClass}
                value={form.email}
                onChange={set("email")}
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label htmlFor="password" className={labelClass}>
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                minLength={8}
                placeholder="Minimum 8 characters"
                className={inputClass}
                value={form.password}
                onChange={set("password")}
              />
            </div>

            {/* STUDENT FIELDS */}
            {role === "student" ? (
              <div>
                <label htmlFor="department" className={labelClass}>
                  Department
                </label>
                <input
                  id="department"
                  type="text"
                  placeholder="e.g. Computer Science"
                  className={inputClass}
                  value={form.department}
                  onChange={set("department")}
                />
              </div>
            ) : (
              <>
                {/* RECRUITER FIELDS */}
                <div>
                  <label htmlFor="company" className={labelClass}>
                    Company
                  </label>
                  <select
                    id="company"
                    required
                    className={`${inputClass} [color-scheme:dark]`}
                    value={form.companyId}
                    onChange={set("companyId")}
                  >
                    <option value="">Select your company</option>
                    {companies.map((c) => (
                      <option key={c.company_id} value={c.company_id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="designation" className={labelClass}>
                    Designation
                  </label>
                  <input
                    id="designation"
                    type="text"
                    placeholder="e.g. HR Manager"
                    className={inputClass}
                    value={form.designation}
                    onChange={set("designation")}
                  />
                </div>
              </>
            )}

            {/* ERROR */}
            {error && (
              <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                {error}
              </p>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy ? "Creating account..." : "Create account →"}
            </button>

          </form>

          <div className="mt-7 border-t border-slate-800 pt-6 text-center">
            <p className="text-sm text-slate-400">
              Already registered?{" "}
              <Link
                href="/login"
                className="font-semibold text-blue-400 hover:text-blue-300"
              >
                Log in
              </Link>
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}
