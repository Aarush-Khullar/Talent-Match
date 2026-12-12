"use client";
import { useState } from "react";
import { api } from "@/lib/client";
import { STATUSES } from "@/lib/types";
import StatusBadge from "@/components/StatusBadge";

export type Applicant = {
  application_id: number;
  name: string;
  email: string;
  department: string | null;
  skills: string;
  status: string;
  similarity: string | null;
  applied_at: string;
};

export default function ApplicationTable({ rows, onChange }: { rows: Applicant[]; onChange: () => void }) {
  const [error, setError] = useState("");

  async function setStatus(id: number, status: string) {
    setError("");
    try {
      await api(`/api/applications/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
      onChange();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  if (!rows.length) return <p className="text-sm tm-muted">No applications yet.</p>;

  return (
    <div className="overflow-x-auto">
      {error && <p className="mb-2 text-sm text-[var(--danger)]">{error}</p>}

      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-b border-[var(--border)] bg-[var(--surface-secondary)] text-xs uppercase tm-muted">
          <tr>
            <th className="p-2">#</th>
            <th className="p-2">Candidate</th>
            <th className="p-2">Skills</th>
            <th className="p-2">Match</th>
            <th className="p-2">Status</th>
            <th className="p-2">Change status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.application_id} className="border-b border-[var(--border)] align-top last:border-0">
              <td className="p-2 tm-muted">{i + 1}</td>

              <td className="p-2">
                <div className="font-medium text-[var(--foreground)]">{r.name}</div>
                <div className="text-xs tm-muted">
                  {r.email}{r.department ? ` · ${r.department}` : ""}
                </div>
              </td>

              <td className="p-2 text-xs tm-muted">{r.skills || "-"}</td>

              <td className="p-2 font-semibold text-[var(--accent)]">
                {r.similarity != null ? `${Math.round(Number(r.similarity) * 100)}%` : "-"}
              </td>

              <td className="p-2">
                <StatusBadge status={r.status} />
              </td>

              <td className="p-2">
                <select
                  className="input !w-auto"
                  value={r.status}
                  onChange={(e) => setStatus(r.application_id, e.target.value)}
                >
                  {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
