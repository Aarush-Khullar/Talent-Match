"use client";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/client";
import type { ApplicationRow } from "@/lib/types";
import StatusBadge from "@/components/StatusBadge";

export default function ApplicationsPage() {
  const [apps, setApps] = useState<ApplicationRow[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    api<ApplicationRow[]>("/api/applications").then(setApps).catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  async function withdraw(id: number) {
    if (!confirm("Withdraw this application?")) return;
    try {
      await api(`/api/applications?id=${id}`, { method: "DELETE" });
      load();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <div className="space-y-4">
      <h1 className="tm-heading text-2xl font-bold">My applications</h1>

      {error && <p className="text-sm text-[var(--danger)]">{error}</p>}

      {apps.length === 0 ? (
        <p className="text-sm tm-muted">You have not applied to any internship yet.</p>
      ) : (
        <div className="tm-card divide-y divide-[var(--border)] p-0">
          {apps.map((a) => (
            <div key={a.application_id} className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-semibold text-[var(--foreground)]">{a.title}</div>
                  <div className="text-sm tm-muted">
                    {a.company} · applied {a.applied_at.slice(0, 10)}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {a.match_score != null && (
                    <span className="text-sm font-semibold text-[var(--accent)]">
                      {Math.round(Number(a.match_score) * 100)}% match
                    </span>
                  )}

                  <StatusBadge status={a.status} />

                  <button
                    className="btn-secondary"
                    onClick={() => setOpen(open === a.application_id ? null : a.application_id)}
                  >
                    {open === a.application_id ? "Hide history" : "History"}
                  </button>

                  {["Applied", "Under Review"].includes(a.status) && (
                    <button className="btn-danger" onClick={() => withdraw(a.application_id)}>
                      Withdraw
                    </button>
                  )}
                </div>
              </div>

              {open === a.application_id && (
                <ol className="mt-3 space-y-1 border-l-2 border-[var(--primary)] pl-4 text-sm">
                  {a.history.map((h, k) => (
                    <li key={k}>
                      <span className="tm-muted">
                        {String(h.at).replace("T", " ").slice(0, 16)}
                      </span>{" "}
                      {h.old ? (
                        <>{h.old} → <b className="text-[var(--foreground)]">{h.new}</b></>
                      ) : (
                        <>Submitted as <b className="text-[var(--foreground)]">{h.new}</b></>
                      )}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
