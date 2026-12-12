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

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--background)] p-4 md:p-8">
      <div className="grid min-h-[700px] w-full max-w-6xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl shadow-black/40 md:grid-cols-2">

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
              Join the community
            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight">
              Your next opportunity starts with
              <span className="text-[var(--accent)]"> one connection.</span>
            </h2>

            <p className="mt-6 leading-7 tm-muted">
              Create your TalentMatch account and discover a smarter way
              to connect skills, people and opportunities.
            </p>

            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-white/[0.04] p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-xl text-[var(--accent)]">
                  01
                </div>
                <div>
                  <p className="font-semibold text-[var(--foreground)]">Create your profile</p>
                  <p className="mt-1 text-sm tm-muted">
                    Showcase your skills and experience.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-white/[0.04] p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-xl text-[var(--accent)]">
                  02
                </div>
                <div>
                  <p className="font-semibold text-[var(--foreground)]">Find your match</p>
                  <p className="mt-1 text-sm tm-muted">
                    Connect with relevant opportunities.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-white/[0.04] p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-xl text-[var(--accent)]">
                  03
                </div>
                <div>
                  <p className="font-semibold text-[var(--foreground)]">Grow your career</p>
                  <p className="mt-1 text-sm tm-muted">
                    Take the next step in your journey.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-xs tm-muted">
            © 2026 TalentMatch. All rights reserved.
          </p>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex flex-col justify-center bg-[var(--surface)] px-6 py-10 sm:px-12 lg:px-16">
          <div className="mb-8 md:hidden">
            <h1 className="text-3xl font-bold text-[var(--foreground)]">
              TalentMatch<span className="text-[var(--accent)]">.</span>
            </h1>
          </div>

          <div className="mb-7">
            <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
              Get started
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Create your account
            </h2>

            <p className="mt-3 text-sm tm-muted">
              Join TalentMatch and discover new opportunities.
            </p>
          </div>

          <form onSubmit={submit} className="space-y-4">
            {/* ROLE SELECTOR */}
            <div>
              <label className="label">I am joining as</label>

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

            {/* NAME */}
            <div>
              <label htmlFor="name" className="label">Full name</label>
              <input
                id="name"
                type="text"
                required
                placeholder="Enter your full name"
                className="input"
                value={form.name}
                onChange={set("name")}
              />
            </div>

            {/* EMAIL */}
            <div>
              <label htmlFor="email" className="label">Email address</label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                className="input"
                value={form.email}
                onChange={set("email")}
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label htmlFor="password" className="label">Password</label>
              <input
                id="password"
                type="password"
                required
                minLength={8}
                placeholder="Minimum 8 characters"
                className="input"
                value={form.password}
                onChange={set("password")}
              />
            </div>

            {/* STUDENT FIELDS */}
            {role === "student" ? (
              <div>
                <label htmlFor="department" className="label">Department</label>
                <input
                  id="department"
                  type="text"
                  placeholder="e.g. Computer Science"
                  className="input"
                  value={form.department}
                  onChange={set("department")}
                />
              </div>
            ) : (
              <>
                {/* RECRUITER FIELDS */}
                <div>
                  <label htmlFor="company" className="label">Company</label>
                  <select
                    id="company"
                    required
                    className="input"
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
                  <label htmlFor="designation" className="label">Designation</label>
                  <input
                    id="designation"
                    type="text"
                    placeholder="e.g. HR Manager"
                    className="input"
                    value={form.designation}
                    onChange={set("designation")}
                  />
                </div>
              </>
            )}

            {/* ERROR */}
            {error && (
              <p className="rounded-lg border border-[var(--danger)]/20 bg-[var(--danger)]/10 p-3 text-sm text-[var(--danger)]">
                {error}
              </p>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={busy}
              className="tm-btn w-full py-3.5"
            >
              {busy ? "Creating account..." : "Create account →"}
            </button>
          </form>

          <div className="mt-7 border-t border-[var(--border)] pt-6 text-center">
            <p className="text-sm tm-muted">
              Already registered?{" "}
              <Link
                href="/login"
                className="font-semibold text-[var(--accent)] hover:opacity-80"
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
