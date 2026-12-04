import { cva } from "class-variance-authority";
import type { StudentStatus } from "@/src/types/domain";

export const STATUS_LABELS: Record<StudentStatus, string> = { active: "Ativo", inactive: "Inativo", transferred: "Transferido" };

const statusBadgeVariants = cva("inline-flex items-center whitespace-nowrap rounded-control border px-2 py-1 text-xs font-semibold", {
  variants: {
    status: {
      active: "border-accent/50 text-accent",
      inactive: "border-warn/50 text-warn",
      transferred: "border-danger/50 text-danger",
    },
  },
});

export function StatusBadge({ status }: { status: StudentStatus }) {
  return <span className={statusBadgeVariants({ status })}>{STATUS_LABELS[status]}</span>;
}
