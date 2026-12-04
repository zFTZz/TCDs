import type { Student } from "@/src/types/domain";

/** Dados sintéticos para desenvolvimento; não representam pessoas reais. */
export const MOCK_STUDENTS = [
  { id: "8b6f3d19-2d43-4d11-9e2e-1a0e2e8b0001", name: "Ana Beatriz Lima", registration: "2026-0001", classroomId: "c1000000-0000-4000-8000-000000000001", classroomName: "1º Ano A", status: "active", createdAt: "2026-02-02T12:00:00.000Z", updatedAt: "2026-02-02T12:00:00.000Z" },
  { id: "8b6f3d19-2d43-4d11-9e2e-1a0e2e8b0002", name: "Bruno Henrique Alves", registration: "2026-0002", classroomId: "c1000000-0000-4000-8000-000000000001", classroomName: "1º Ano A", status: "active", createdAt: "2026-02-02T12:00:00.000Z", updatedAt: "2026-02-04T12:00:00.000Z" },
  { id: "8b6f3d19-2d43-4d11-9e2e-1a0e2e8b0003", name: "Carolina Mendes Rocha", registration: "2026-0003", classroomId: "c1000000-0000-4000-8000-000000000001", classroomName: "1º Ano A", status: "inactive", createdAt: "2026-02-02T12:00:00.000Z", updatedAt: "2026-03-01T12:00:00.000Z" },
  { id: "8b6f3d19-2d43-4d11-9e2e-1a0e2e8b0004", name: "Diego Matheus Costa", registration: "2026-0004", classroomId: "c2000000-0000-4000-8000-000000000001", classroomName: "1º Ano B", status: "transferred", createdAt: "2026-02-02T12:00:00.000Z", updatedAt: "2026-03-10T12:00:00.000Z" },
  { id: "8b6f3d19-2d43-4d11-9e2e-1a0e2e8b0005", name: "Eduarda Martins Silva", registration: "2026-0005", classroomId: "c2000000-0000-4000-8000-000000000001", classroomName: "1º Ano B", status: "active", createdAt: "2026-02-02T12:00:00.000Z", updatedAt: "2026-02-02T12:00:00.000Z" },
  { id: "8b6f3d19-2d43-4d11-9e2e-1a0e2e8b0006", name: "Felipe Augusto Nunes", registration: "2026-0006", classroomId: "c2000000-0000-4000-8000-000000000001", classroomName: "1º Ano B", status: "active", createdAt: "2026-02-02T12:00:00.000Z", updatedAt: "2026-02-02T12:00:00.000Z" },
  { id: "8b6f3d19-2d43-4d11-9e2e-1a0e2e8b0007", name: "Gabriela Souza Reis", registration: "2026-0007", classroomId: "c3000000-0000-4000-8000-000000000001", classroomName: "2º Ano A", status: "inactive", createdAt: "2026-02-02T12:00:00.000Z", updatedAt: "2026-03-04T12:00:00.000Z" },
  { id: "8b6f3d19-2d43-4d11-9e2e-1a0e2e8b0008", name: "Heitor Viana Duarte", registration: "2026-0008", classroomId: "c3000000-0000-4000-8000-000000000001", classroomName: "2º Ano A", status: "active", createdAt: "2026-02-02T12:00:00.000Z", updatedAt: "2026-02-02T12:00:00.000Z" }
] as const satisfies readonly Student[];
