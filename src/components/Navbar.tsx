"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { api } from "@/lib/client";

type Props = {
  role: "student" | "recruiter";
  name: string;
};

const LINKS = {
  student: [
    ["/student/dashboard", "Dashboard"],
    ["/student/internships", "Internships"],
    ["/student/recommendations", "Recommended"],
    ["/student/applications", "My Applications"],
    ["/student/profile", "Profile"],
  ],
  recruiter: [
    ["/recruiter/dashboard", "Dashboard"],
    ["/recruiter/internships/new", "Post Internship"],
  ],
} as const;

export default function Navbar({ role, name }: Props) {
  const path = usePathname();
  const router = useRouter();

  async function logout() {
    await api("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-4 sm:px-6 lg:px-8">

        {/* LOGO */}
        <Link
          href={`/${role}/dashboard`}
          className="shrink-0 text-xl font-bold tracking-tight text-[var(--foreground)]"
        >
          TalentMatch<span className="text-[var(--accent)]">.</span>
        </Link>

        {/* NAVIGATION */}
        <nav className="flex flex-1 items-center gap-1 overflow-x-auto whitespace-nowrap">
          {LINKS[role].map(([href, label]) => {
            const active =
              path === href || path.startsWith(href + "/");

            return (
              <Link
                key={href}
                href={href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                  active
                    ? "bg-[var(--primary)]/10 text-[var(--accent)]"
                    : "text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* USER SECTION */}
        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="max-w-36 truncate text-sm font-medium text-[var(--foreground)]">
              {name}
            </p>
            <p className="text-xs capitalize tm-muted">{role}</p>
          </div>

          {/* USER AVATAR */}
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 text-sm font-semibold text-[var(--accent)]">
            {name?.charAt(0).toUpperCase() || "U"}
          </div>

          {/* LOGOUT */}
          <button
            onClick={logout}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface-secondary)] px-3 py-2 text-sm font-medium text-[var(--muted)] transition hover:border-[var(--danger)]/40 hover:bg-[var(--danger)]/10 hover:text-[var(--danger)]"
          >
            Log out
          </button>
        </div>
      </div>
    </header>
  );
}
