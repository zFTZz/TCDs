import Link from "next/link";
import { buttonVariants } from "@/src/components/ui/button";

export default function StudentDetailLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex flex-col gap-6">
      <Link href="/students" className={buttonVariants({ variant: "ghost", size: "sm", className: "self-start" })}>
        <span aria-hidden="true">←</span> Voltar para a listagem
      </Link>
      {children}
    </div>
  );
}
