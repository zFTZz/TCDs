import "server-only";
import { createClient } from "@/src/lib/supabase/server";
import type { Student, StudentStatus } from "@/src/types/domain";

const STUDENT_COLUMNS = "id, name, registration, status, classroom_id, created_at, updated_at, classrooms(name)";
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type StudentRow = {
  id: string;
  name: string;
  registration: string;
  status: string;
  classroom_id: string;
  created_at: string;
  updated_at: string;
  classrooms: { name: string } | null;
};

/** Converte a linha do banco (snake_case) no tipo de domínio (camelCase). */
function toStudent(row: StudentRow): Student {
  return {
    id: row.id,
    name: row.name,
    registration: row.registration,
    classroomId: row.classroom_id,
    classroomName: row.classrooms?.name ?? "—",
    status: row.status as StudentStatus,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function listStudents(): Promise<Student[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("students").select(STUDENT_COLUMNS).order("name");
  if (error) throw new Error(`Falha ao listar estudantes: ${error.message}`);
  return data.map(toStudent);
}

export async function getStudent(id: string): Promise<Student | null> {
  if (!UUID_PATTERN.test(id)) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.from("students").select(STUDENT_COLUMNS).eq("id", id).maybeSingle();
  if (error) throw new Error(`Falha ao buscar estudante: ${error.message}`);
  return data ? toStudent(data) : null;
}
