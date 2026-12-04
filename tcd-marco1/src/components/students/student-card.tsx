"use client";

import type { Student } from "@/src/types/domain";

type StudentCardProps = { student: Student };

const STATUS_LABELS: Record<Student["status"], string> = { active: "Ativo", inactive: "Inativo", transferred: "Transferido" };

export function StudentCard({ student }: StudentCardProps) {
  return (
    <article className="student-card" aria-label={`Estudante ${student.name}`}>
      <header className="student-card__header">
        <div>
          <p className="eyebrow">Registro estudantil</p>
          <h2>{student.name}</h2>
        </div>
        <span className={`status status--${student.status}`} aria-label={`Status: ${STATUS_LABELS[student.status]}`}>
          {STATUS_LABELS[student.status]}
        </span>
      </header>
      <dl className="student-card__details">
        <div><dt>Matrícula</dt><dd>{student.registration}</dd></div>
        <div><dt>Turma</dt><dd>{student.classroomName}</dd></div>
      </dl>
    </article>
  );
}
