import type { Metadata } from "next";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { PageHeader } from "@/components/ui/PageHeader";
import { culture } from "@/constants/content";

export const metadata: Metadata = {
  title: "Time",
  description: "Time enxuto, mentalidade sênior e entrega consistente.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Time"
        title="Time enxuto. Mentalidade sênior. Entrega consistente"
        text="Nosso time atua com foco em produto, performance e evolução contínua, reduzindo riscos e aumentando a eficiência."
      />

      <section aria-labelledby="titulo-cultura" className="shell">
        <h2 id="titulo-cultura" className="headline mb-3 md:text-center">
          Cultura de excelência
        </h2>
        <p className="lead mb-8 max-w-2xl md:mx-auto md:text-center">
          Investimos em pessoas que valorizam qualidade, aprendizado contínuo e colaboração genuína.
        </p>
        <ul className="rise-list grid gap-4 md:grid-cols-3">
          {culture.map((item) => (
            <li key={item} className="glass rounded-[1.75rem] p-6 text-xl font-semibold">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <ClosingCta />
    </>
  );
}
