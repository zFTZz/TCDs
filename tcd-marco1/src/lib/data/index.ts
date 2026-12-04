import { MOCK_STUDENTS } from "./students";
import type { Student } from "@/src/types/domain";

const delay = (milliseconds: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, milliseconds));

export async function listStudents(): Promise<Student[]> {
  await delay(650);
  return [...MOCK_STUDENTS];
}

export async function getStudent(id: string): Promise<Student | null> {
  await delay(650);
  const student = MOCK_STUDENTS.find((item) => item.id === id);
  return student ? { ...student } : null;
}
