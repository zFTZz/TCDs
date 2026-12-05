import type { Metadata } from "next";
import Link from "next/link";
import { ThemeProvider } from "@/src/components/theme/theme-provider";
import { themeScript } from "@/src/components/theme/theme-script";
import { ThemeToggle } from "@/src/components/theme/theme-toggle";
import "./globals.css";

export const metadata: Metadata = { title: "Avaliação Atitudinal", description: "Marco 2 — componentes, banco e visualização" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-theme="dark" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <ThemeProvider>
          <header className="border-b border-line">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-gutter py-gutter sm:px-gutter-md lg:px-gutter-lg">
              <Link href="/students" className="rounded-control text-sm font-bold uppercase tracking-widest text-accent">Avaliação Atitudinal</Link>
              <ThemeToggle />
            </div>
          </header>
          <main className="mx-auto max-w-6xl px-gutter py-section sm:px-gutter-md sm:py-section-md lg:px-gutter-lg lg:py-section-lg">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
