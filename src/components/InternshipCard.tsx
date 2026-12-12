
"use client";

import { useState } from "react";
import { api } from "@/lib/client";
import type { Internship } from "@/lib/types";

type Props = { item: Internship; onChange?: () => void };

export default function InternshipCard({ item, onChange }: Props) {
  const [applied, setApplied] = useState(!!item.applied);
  const [saved, setSaved] = useState(!!item.saved);
  const [msg, setMsg] = useState<{ text: string; error: boolean } | null>(null);
  const [gap, setGap] = useState<
    { skill_name: string; required_level: string }[] | null
  >(null);
  const [busy, setBusy] = useState(false);

  async function apply() {
    setBusy(true);
    setMsg(null);

    try {
      await api("/api/applications", {
        method: "POST",
        body: JSON.stringify({ internshipId: item.internship_id }),
      });

      setApplied(true);
      setSaved(false);
      setMsg({ text: "Application submitted", error: false });
      onChange?.();
    } catch (e) {
      setMsg({ text: (e as Error).message, error: true });
    } finally {
      setBusy(false);
    }
  }

  async function toggleSave() {
    try {
      if (saved) {
        await api(`/api/saved?internshipId=${item.internship_id}`, {
          method: "DELETE",
        });
      } else {
        await api("/api/saved", {
          method: "POST",
          body: JSON.stringify({ internshipId: item.internship_id }),
        });
      }

      setSaved(!saved);
      onChange?.();
    } catch (e) {
      setMsg({ text: (e as Error).message, error: true });
    }
  }

  async function showGap() {
    if (gap) {
      setGap(null);
      return;
    }

    try {
      setGap(
        await api(`/api/skill-gap?internshipId=${item.internship_id}`)
      );
    } catch (e) {
      setMsg({ text: (e as Error).message, error: true });
    }
  }

  const match =
    item.similarity != null
      ? Math.round(Number(item.similarity) * 100)
      : null;

  return (
    <div className="tm-card transition hover:border-blue-500/50">
      {/* Title and company */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="tm-heading text-base">{item.title}</h3>
          <p className="mt-1 text-sm tm-muted">{item.company}</p>
        </div>

        {match !== null && (
          <span className="shrink-0 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-[var(--accent)]">
            {match}% match
          </span>
        )}
      </div>

      {/* Internship details */}
      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        {item.location && (
          <span className="rounded-lg border border-[var(--border)] bg-[var(--surface-secondary)] px-2.5 py-1.5 tm-muted">
            {item.location}
          </span>
        )}

        {item.type && (
          <span className="rounded-lg border border-[var(--border)] bg-[var(--surface-secondary)] px-2.5 py-1.5 tm-muted">
            {item.type}
          </span>
        )}

        {item.stipend && (
          <span className="rounded-lg border border-[var(--border)] bg-[var(--surface-secondary)] px-2.5 py-1.5 tm-muted">
            Stipend {Number(item.stipend).toLocaleString()}
          </span>
        )}

        {item.deadline && (
          <span className="rounded-lg border border-[var(--border)] bg-[var(--surface-secondary)] px-2.5 py-1.5 tm-muted">
            Apply by {String(item.deadline).slice(0, 10)}
          </span>
        )}
      </div>

      {/* Description */}
      {item.description && (
        <p className="mt-4 line-clamp-3 text-sm leading-relaxed tm-muted">
          {item.description}
        </p>
      )}

      {/* Skill gap */}
      {gap && (
        <div className="mt-4 rounded-xl border border-[var(--warning)]/25 bg-[var(--warning)]/5 p-3 text-sm">
          {gap.length === 0 ? (
            <span className="text-[var(--success)]">
              You have every required skill.
            </span>
          ) : (
            <>
              <span className="font-semibold text-[var(--warning)]">
                Skills to learn:
              </span>
              <p className="mt-1 tm-muted">
                {gap
                  .map((g) => `${g.skill_name} (${g.required_level})`)
                  .join(", ")}
              </p>
            </>
          )}
        </div>
      )}

      {/* Success/error message */}
      {msg && (
        <p
          className={`mt-3 text-sm ${
            msg.error
              ? "text-[var(--danger)]"
              : "text-[var(--success)]"
          }`}
        >
          {msg.text}
        </p>
      )}

      {/* Actions */}
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          className="tm-btn"
          disabled={applied || busy}
          onClick={apply}
        >
          {busy ? "Applying..." : applied ? "Applied" : "Apply"}
        </button>

        <button className="btn-secondary" onClick={toggleSave}>
          {saved ? "Unsave" : "Save"}
        </button>

        <button className="btn-secondary" onClick={showGap}>
          {gap ? "Hide skill gap" : "Skill gap"}
        </button>
      </div>
    </div>
  );
}
