
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/client";
import type { ApplicationRow, Internship } from "@/lib/types";
import StatusBadge from "@/components/StatusBadge";

export default function StudentDashboard() {
  const [apps, setApps] = useState<ApplicationRow[]>([]);
  const [recs, setRecs] = useState<Internship[]>([]);
  const [personalised, setPersonalised] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api<ApplicationRow[]>("/api/applications"),
      api<{ personalised: boolean; results: Internship[] }>("/api/recommendations"),
    ])
      .then(([a, r]) => {
        setApps(a);
        setRecs(r.results.slice(0, 3));
        setPersonalised(r.personalised);
      })
      .finally(() => setLoading(false));
  }, []);

  const count = (s: string) => apps.filter((a) => a.status === s).length;

  const stats = [
    { label: "Total Applications", value: apps.length, color: "text-blue-400", icon: "01" },
    { label: "Under Review", value: count("Under Review"), color: "text-amber-400", icon: "02" },
    { label: "Shortlisted", value: count("Shortlisted"), color: "text-cyan-400", icon: "03" },
    { label: "Selected", value: count("Selected"), color: "text-emerald-400", icon: "04" },
    { label: "Rejected", value: count("Rejected"), color: "text-red-400", icon: "05" },
  ];

  return (
    <div className="space-y-8">

      {/* WELCOME SECTION */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-700 bg-gradient-to-r from-[#101D35] to-[#142B49] p-7 sm:p-9">

        <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Student Portal
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Welcome to TalentMatch.
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
              Track your applications, discover opportunities and find internships
              that match your skills and ambitions.
            </p>
          </div>

          <Link
            href="/student/internships"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
          >
            Explore internships →
          </Link>

        </div>
      </section>

      {/* STATISTICS */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-white">
            Application Overview
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Keep track of your application progress.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">

          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-700/80 bg-[#111827] p-5 transition hover:border-blue-500/40"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">
                  {stat.label}
                </span>
                <span className="text-xs text-slate-600">
                  {stat.icon}
                </span>
              </div>

              <p className={`mt-5 text-3xl font-bold ${stat.color}`}>
                {loading ? "—" : stat.value}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* RECOMMENDATIONS */}
      <section>

        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Top matches for you
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Opportunities selected based on your profile.
            </p>
          </div>

          <Link
            href="/student/recommendations"
            className="shrink-0 text-sm font-semibold text-blue-400 transition hover:text-blue-300"
          >
            View all →
          </Link>
        </div>

        {loading ? (
          <div className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-36 animate-pulse rounded-2xl border border-slate-800 bg-[#111827]"
              />
            ))}
          </div>
        ) : !personalised ? (

          <div className="rounded-2xl border border-blue-500/20 bg-[#111827] p-6">
            <p className="font-semibold text-white">
              Complete your profile to unlock recommendations
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Add your resume text and skills to receive personalised internship matches.
            </p>
            <Link
              href="/student/profile"
              className="mt-4 inline-flex rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Complete profile →
            </Link>
          </div>

        ) : recs.length === 0 ? (

          <div className="rounded-2xl border border-slate-700 bg-[#111827] p-6">
            <p className="font-medium text-white">
              No recommendations available yet.
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Check back later for internship opportunities matching your profile.
            </p>
          </div>

        ) : (

          <div className="grid gap-4 md:grid-cols-3">

            {recs.map((r) => (
              <div
                key={r.internship_id}
                className="group rounded-2xl border border-slate-700 bg-[#111827] p-5 transition duration-200 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/5"
              >

                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-base font-semibold text-white transition group-hover:text-blue-400">
                      {r.title}
                    </p>
                    <p className="mt-2 text-sm text-slate-400">
                      {r.company}
                    </p>
                  </div>

                  <div className="shrink-0 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1.5">
                    <span className="text-sm font-bold text-emerald-400">
                      {Math.round(Number(r.similarity) * 100)}%
                    </span>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-800 pt-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Profile match
                  </p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-blue-500"
                      style={{
                        width: `${Math.max(0, Math.min(100, Number(r.similarity) * 100))}%`,
                      }}
                    />
                  </div>
                </div>

              </div>
            ))}

          </div>
        )}

      </section>

      {/* RECENT APPLICATIONS */}
      <section>

        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Recent applications
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Your latest internship applications.
            </p>
          </div>

          <Link
            href="/student/applications"
            className="text-sm font-semibold text-blue-400 transition hover:text-blue-300"
          >
            View all →
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-700 bg-[#111827]">

          {loading ? (
            <div className="p-6 text-sm text-slate-400">
              Loading applications...
            </div>
          ) : apps.length === 0 ? (

            <div className="p-8 text-center">
              <p className="font-semibold text-white">
                No applications yet
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Your internship applications will appear here.
              </p>
              <Link
                href="/student/internships"
                className="mt-4 inline-flex text-sm font-semibold text-blue-400 hover:text-blue-300"
              >
                Browse internships →
              </Link>
            </div>

          ) : (

            <div>
              {apps.slice(0, 5).map((a, index) => (
                <div
                  key={a.application_id}
                  className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between ${
                    index !== 0 ? "border-t border-slate-800" : ""
                  }`}
                >

                  <div>
                    <p className="font-semibold text-white">
                      {a.title}
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      {a.company}
                    </p>
                  </div>

                  <StatusBadge status={a.status} />

                </div>
              ))}
            </div>

          )}

        </div>
      </section>

    </div>
  );
}
