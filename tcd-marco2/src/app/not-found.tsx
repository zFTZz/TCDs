import Link from "next/link";
import { buttonVariants } from "@/src/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex flex-col items-start gap-6 py-10">
      <p className="text-eyebrow font-bold uppercase tracking-widest text-accent">Erro 404</p>
      <h1 className="text-display font-bold tracking-tight">Página não encontrada.</h1>
      <p className="max-w-xl text-lg text-muted">O endereço não existe ou o estudante não está cadastrado.</p>
      <Link href="/students" className={buttonVariants()}>Voltar para estudantes <span aria-hidden="true">→</span></Link>
    </section>
  );
}
