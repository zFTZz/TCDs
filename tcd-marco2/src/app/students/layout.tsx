/** Permanece montado entre a listagem e o detalhe; o cabeçalho é comum às duas telas. */
export default function StudentsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-4 border-b border-line pb-8">
        <p className="text-eyebrow font-bold uppercase tracking-widest text-accent">Sistema de Avaliação Atitudinal · Marco 2</p>
        <h1 className="text-display font-bold tracking-tight">Estudantes</h1>
        <p className="max-w-2xl text-base text-muted sm:text-lg">Consulte matrículas, turmas e a situação de cada estudante. Dados fictícios, apenas leitura.</p>
      </header>
      {children}
    </div>
  );
}
