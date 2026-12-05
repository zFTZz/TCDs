import Link from "next/link";
import type { Student } from "@/src/types/domain";
import { StatusBadge } from "./status-badge";

type StudentCardProps = { student: Student };

/** Server Component: sem estado nem eventos; renderiza HTML no servidor. */
export function StudentCard({ student }: StudentCardProps) {
  return (
    <Link
      href={`/students/${student.id}`}
      className="flex h-full flex-col gap-4 rounded-card border border-line bg-panel p-card transition hover:-translate-y-1 hover:border-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-xl font-bold tracking-tight">{student.name}</h2>
        <StatusBadge status={student.status} />
      </div>
      <p className="mt-auto flex flex-col gap-1 border-t border-line pt-4">
        <span className="text-eyebrow uppercase tracking-widest text-muted">Matrícula</span>
        <span className="text-sm">{student.registration}</span>
      </p>
    </Link>
  );
}
