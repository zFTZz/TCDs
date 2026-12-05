import { notFound } from "next/navigation";
import { getStudent } from "@/src/lib/data";
import { StatusBadge } from "@/src/components/students/status-badge";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeStyle: "short", timeZone: "America/Sao_Paulo" });

export default async function StudentDetailPage({ params }: { params: Promise<{ studentId: string }> }) {
  const { studentId } = await params;
  const student = await getStudent(studentId);
  if (!student) notFound();

  const fields = [
    { label: "Matrícula", value: student.registration },
    { label: "Status", value: <StatusBadge status={student.status} /> },
    { label: "Turma", value: student.classroomName },
    { label: "Cadastrado em", value: dateFormatter.format(new Date(student.createdAt)) },
    { label: "Atualizado em", value: dateFormatter.format(new Date(student.updatedAt)) },
    { label: "Identificador", value: <code className="break-all text-sm">{student.id}</code> },
  ];

  return (
    <article className="rounded-card border border-line bg-panel p-card sm:p-gutter-lg">
      <p className="text-eyebrow font-bold uppercase tracking-widest text-accent">Registro estudantil</p>
      <h2 className="mt-2 border-b border-line pb-6 text-3xl font-bold tracking-tight sm:text-4xl">{student.name}</h2>
      <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {fields.map((field) => (
          <div key={field.label} className="flex flex-col gap-2">
            <dt className="text-eyebrow uppercase tracking-widest text-muted">{field.label}</dt>
            <dd>{field.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
