import { redirect } from "next/navigation";

/** A listagem de estudantes é o ponto de entrada do sistema. */
export default function Home() {
  redirect("/students");
}
