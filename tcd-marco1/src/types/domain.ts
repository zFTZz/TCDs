/** Tipos de domínio derivados do UML e do diagrama ER do Marco 1. */
export type StudentStatus = "active" | "inactive" | "transferred";
export type AttitudeScore = 1 | 2 | 3 | 4 | 5;

export type Classroom = {
  id: string;
  name: string;
  schoolYear: number;
  createdAt: string;
  updatedAt: string;
};

export type Teacher = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
};

export type AttitudeCategory = {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
};

export type Student = {
  id: string;
  name: string;
  registration: string;
  classroomId: string;
  classroomName: string;
  status: StudentStatus;
  createdAt: string;
  updatedAt: string;
};

export type AttitudinalEvaluation = {
  id: string;
  studentId: string;
  teacherId: string;
  categoryId: string;
  score: AttitudeScore;
  observedAt: string;
  observation: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; code?: string };
