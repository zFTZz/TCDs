import { listStudents } from "@/src/lib/data";
import { StudentCard } from "@/src/components/students/student-card";

export default async function StudentsPage() {
  const students = await listStudents();

  if (students.length === 0) {
    return <p className="rounded-card border border-dashed border-line p-8 text-center text-muted" role="status">Nenhum estudante cadastrado.</p>;
  }

  return (
    <section aria-labelledby="students-count" className="flex flex-col gap-6">
      <p id="students-count" className="text-sm text-muted"><strong className="text-2xl text-accent">{students.length}</strong> registros</p>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {students.map((student) => <li key={student.id}><StudentCard student={student} /></li>)}
      </ul>
    </section>
  );
}
