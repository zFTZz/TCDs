"use client";

import { useEffect } from "react";
import { Button } from "@/src/components/ui/button";

export default function StudentsError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);

  return (
    <div role="alert" className="flex flex-col items-start gap-4 rounded-card border border-dashed border-danger p-8">
      <h2 className="text-xl font-bold text-danger">Não foi possível carregar os estudantes.</h2>
      <p className="text-muted">O banco de dados não respondeu. Verifique a conexão e tente novamente.</p>
      <Button onClick={reset}>Tentar novamente</Button>
    </div>
  );
}
