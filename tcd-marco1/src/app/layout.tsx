import type { Metadata } from "next";
import "./styles.css";
export const metadata: Metadata = { title: "Avaliação Atitudinal", description: "Marco 1 — modelo de domínio e interface mock" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="pt-BR"><body>{children}</body></html>; }
