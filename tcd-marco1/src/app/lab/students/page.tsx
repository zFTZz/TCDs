"use client";

import { useEffect, useState } from "react";
import { listStudents } from "@/src/lib/data";
import type { Student } from "@/src/types/domain";
import { StudentCard } from "@/src/components/students/student-card";

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    listStudents()
      .then((data) => { if (!cancelled) { setStudents(data); setIsLoading(false); } })
      .catch(() => { if (!cancelled) { setError("Não foi possível carregar os estudantes."); setIsLoading(false); } });
    return () => { cancelled = true; };
  }, []);

  if (isLoading) return <main className="page-shell" aria-busy="true"><p className="feedback" role="status">Carregando estudantes…</p></main>;
  if (error) return <main className="page-shell"><p className="feedback feedback--error" role="alert">{error}</p></main>;
  if (students.length === 0) return <main className="page-shell"><p className="feedback" role="status">Nenhum estudante cadastrado.</p></main>;

  return (
    <main className="page-shell">
      <header className="page-heading">
        <div><p className="eyebrow">Laboratório · Marco 1</p><h1>Estudantes</h1><p className="lede">Acompanhamento atitudinal por turma, com dados fictícios para validação da interface.</p></div>
        <div className="count-badge" aria-label={`${students.length} estudantes encontrados`}><strong>{students.length}</strong><span>registros</span></div>
      </header>
      <section className="students-grid" aria-label="Lista de estudantes">
        {students.map((student) => <StudentCard key={student.id} student={student} />)}
      </section>
    </main>
  );
}
